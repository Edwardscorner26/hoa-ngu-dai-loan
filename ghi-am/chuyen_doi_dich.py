"""Chuyển mô hình dịch Tencent Hy-MT3-1.8B (Apache-2.0) sang CTranslate2 int8 để chạy trên card 4 GB.

Kiến trúc HunYuanDenseV1 giống Qwen3 (RMSNorm trên query/key từng đầu, GQA, SwiGLU), chỉ khác:
  - tên trọng số query_layernorm/key_layernorm;
  - hệ số RoPE được nhân theo alpha: base * alpha ** (d / (d - 2)).
Không cần PyTorch: đọc thẳng tệp safetensors bằng numpy.

Dùng: python chuyen_doi_dich.py <thư mục mô hình gốc> <thư mục đích>
"""
import json
import os
import shutil
import sys

import numpy as np
from ctranslate2.converters import utils
from ctranslate2.specs import common_spec, transformer_spec


class SafeTensors:
    def __init__(self, path):
        with open(path, 'rb') as f:
            n = int.from_bytes(f.read(8), 'little')
            self.meta = json.loads(f.read(n))
        self.data = np.memmap(path, dtype=np.uint8, mode='r', offset=8 + n)

    def __getitem__(self, name):
        m = self.meta[name]
        a, b = m['data_offsets']
        raw = self.data[a:b]
        if m['dtype'] == 'BF16':
            x = np.frombuffer(raw.tobytes(), dtype=np.uint16).astype(np.uint32) << 16
            x = x.view(np.float32)
        else:
            x = np.frombuffer(raw.tobytes(), dtype={'F16': np.float16, 'F32': np.float32}[m['dtype']]).astype(np.float32)
        return x.reshape(m['shape'])


def convert(src, dst, quantization='int8_float16'):
    cfg = json.load(open(os.path.join(src, 'config.json'), encoding='utf-8'))
    st = SafeTensors(os.path.join(src, 'model.safetensors'))
    d = cfg['head_dim']
    base = cfg['rope_theta'] * cfg['rope_scaling']['alpha'] ** (d / (d - 2))
    spec = transformer_spec.TransformerDecoderModelSpec.from_config(
        cfg['num_hidden_layers'], cfg['num_attention_heads'],
        activation=common_spec.Activation.SWISH, pre_norm=True, ffn_glu=True, rms_norm=True,
        rotary_dim=d, rotary_interleave=False, rotary_base=base,
        num_heads_kv=cfg['num_key_value_heads'], head_dim=d, qk_norm=True)
    dec = spec.decoder
    dec.scale_embeddings = False
    emb = st['model.embed_tokens.weight']
    dec.embeddings.weight = emb
    dec.projection.weight = emb if cfg['tie_word_embeddings'] else st['lm_head.weight']
    dec.layer_norm.gamma = st['model.norm.weight']
    for i, layer in enumerate(dec.layer):
        p = f'model.layers.{i}.'
        att, ffn = layer.self_attention, layer.ffn
        att.layer_norm.gamma = st[p + 'input_layernorm.weight']
        ffn.layer_norm.gamma = st[p + 'post_attention_layernorm.weight']
        att.q_norm.gamma = st[p + 'self_attn.query_layernorm.weight']
        att.k_norm.gamma = st[p + 'self_attn.key_layernorm.weight']
        qkv = [common_spec.LinearSpec() for _ in range(3)]
        for s, k in zip(qkv, 'qkv'):
            s.weight = st[p + f'self_attn.{k}_proj.weight']
        utils.fuse_linear(att.linear[0], qkv)
        att.linear[1].weight = st[p + 'self_attn.o_proj.weight']
        ffn.linear_0.weight = st[p + 'mlp.gate_proj.weight']
        ffn.linear_0_noact.weight = st[p + 'mlp.up_proj.weight']
        ffn.linear_1.weight = st[p + 'mlp.down_proj.weight']

    tok = json.load(open(os.path.join(src, 'tokenizer.json'), encoding='utf-8'))
    vocab = {i: t for t, i in tok['model']['vocab'].items()}
    vocab.update({a['id']: a['content'] for a in tok['added_tokens']})
    n = emb.shape[0]
    spec.register_vocabulary([vocab.get(i, f'<extra_id_{i}>') for i in range(n)])
    spec.config.bos_token = vocab[cfg['bos_token_id']]
    spec.config.eos_token = vocab[cfg['eos_token_id']]
    spec.config.unk_token = ''
    spec.config.layer_norm_epsilon = cfg['rms_norm_eps']
    spec.validate()
    spec.optimize(quantization=quantization)
    os.makedirs(dst, exist_ok=True)
    spec.save(dst)
    shutil.copy(os.path.join(src, 'tokenizer.json'), dst)


if __name__ == '__main__':
    convert(sys.argv[1], sys.argv[2])
    print('Xong:', sys.argv[2])
