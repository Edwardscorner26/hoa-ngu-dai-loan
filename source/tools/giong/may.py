"""Ban gon cua tts.py: LLM nen int8 (nhanh gap doi), nhan giong mau dang ma tieng, tra ve ca ma tieng."""
import sys, os, types, logging, random, time, gc
from duong import *
SRC=os.path.join(G,'src','BreezyVoice-main'); MOD=os.path.join(G,'model')
sys.path[:0]=[SRC,os.path.join(SRC,'third_party','Matcha-TTS')]
import warnings; warnings.filterwarnings('ignore')
pk=types.ModuleType('matcha.utils'); pk.__path__=[os.path.join(SRC,'third_party','Matcha-TTS','matcha','utils')]
lg=types.ModuleType('matcha.utils.pylogger'); lg.get_pylogger=lambda n=__name__: logging.getLogger(n)
import numpy as np, torch
torch.set_num_threads(int(os.environ.get('TH','4')))
import matcha; sys.modules['matcha.utils']=pk; sys.modules['matcha.utils.pylogger']=lg
from hyperpyyaml import load_hyperpyyaml
from whisper.tokenizer import get_tokenizer
def L(f,mm=True): return torch.load(os.path.join(MOD,f),map_location='cpu',weights_only=True,mmap=mm)
SM=os.path.join(MOD,'small.pt') # ban nen, tu tao o lan chay dau, nap nhanh va nhe hon
if os.path.exists(SM): M=torch.load(SM,map_location='cpu',weights_only=False); llm,flow,hift=M['llm'],M['flow'],M['hift']; del M; gc.collect()
else:
    y=open(os.path.join(MOD,'cosyvoice.yaml'),encoding='utf-8').read().split('# processor functions')[0]
    cfg=load_hyperpyyaml(y); llm,flow,hift=cfg['llm'],cfg['flow'],cfg['hift']; del cfg
    llm.load_state_dict(L('llm.pt'),assign=True); llm=torch.ao.quantization.quantize_dynamic(llm.eval(),{torch.nn.Linear},dtype=torch.qint8,inplace=True); gc.collect()
    flow.load_state_dict(L('flow.pt'),assign=True); hift.load_state_dict(L('hift.pt'),assign=True); flow.eval(); hift.eval()
    try: hift.remove_weight_norm()
    except Exception: pass
    torch.save({'llm':llm,'flow':flow,'hift':hift},SM)
TK=get_tokenizer(multilingual=True,num_languages=100,language='en',task='transcribe'); SPK=L('spk2info.pt',False)
enc=lambda t:torch.tensor([TK.encode(t,allowed_special='all')],dtype=torch.int32)
n1=lambda x:torch.tensor([x],dtype=torch.int32); Z=torch.zeros(1,0,dtype=torch.int32)
def mix(m):
    F=torch.nn.functional.normalize; e=sum(w*F(SPK[s]['embedding'].float(),dim=1) for s,w in m.items()); return F(e,dim=1)*13.5
class P: # giong mau: loi + ma tieng + vector giong cho LLM
    def __init__(s,text,tok,emb): s.text,s.tok,s.emb=text,tok,emb
def seed(s): random.seed(s); np.random.seed(s); torch.manual_seed(s)
from fast import Fast; FA=Fast(llm)
def steps(n): # so buoc cua bo tao pho am (goc 10)
    fd=flow.decoder; o=type(fd).forward
    fd.forward=lambda mu,mask,n_timesteps,temperature=1.0,spks=None,cond=None: o(fd,mu=mu,mask=mask,n_timesteps=n,temperature=temperature,spks=spks,cond=cond)
from matcha.utils.audio import mel_spectrogram
def mel_of(wav):
    import soundfile as sf
    x,r=sf.read(wav,dtype='float32'); assert r==22050; return mel_spectrogram(torch.tensor(x)[None],n_fft=1024,num_mels=80,sampling_rate=22050,hop_size=256,win_size=1024,fmin=0,fmax=8000,center=False).squeeze(0).transpose(0,1)[None]
class Vo: # giong o buoc tao am: ma tieng + pho am cua doan mau (tuy chon) + vector giong
    def __init__(s,emb,tok=None,wav=None):
        s.emb=emb; s.tok=Z; s.feat=torch.zeros(1,0,80)
        if tok is not None: f=mel_of(wav); n=min(tok.shape[1],int(f.shape[1]*256/22050*50)); s.tok=tok[:,:n].int(); s.feat=f[:,:int(n/50*22050/256)]
def say(text,vo,prompt=None,sd=1,ratio=20,temp=1.0,rmin=3):
    """vo: vector giong hoac Vo. prompt: noi theo nhip va giong vung cua doan mau. -> (am thanh 22050 Hz, ma tieng)"""
    vo=vo if isinstance(vo,Vo) else Vo(vo); seed(sd); x=enc(text)
    with torch.inference_mode():
        s=FA.infer(x,enc(prompt.text) if prompt is not None else Z,prompt.tok if prompt is not None else Z,prompt.emb if prompt is not None else vo.emb,25,ratio,rmin,temp)
        if s.size(1)<4: return np.zeros(2205,np.float32),s
        m=flow.inference(token=s,token_len=n1(s.size(1)),prompt_token=vo.tok,prompt_token_len=n1(vo.tok.shape[1]),prompt_feat=vo.feat,prompt_feat_len=n1(vo.feat.shape[1]),embedding=vo.emb)
        return hift.inference(mel=m).squeeze().numpy(),s
