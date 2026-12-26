"""Buoc sinh ma tieng nhanh: bang vi tri chi tinh mot lan, bo nho dem cap san. Ket qua giong het ban goc."""
import torch, math
import torch.nn.functional as F
class Fast:
    def __init__(s, lm, tmax=1400):
        s.lm=lm; s.E=lm.llm; s.L=s.E.encoders; a=s.L[0].self_attn; s.h,s.d=a.h,a.d_k; s.T=tmax; s.K=torch.zeros(len(s.L),s.h,tmax,s.d); s.V=torch.zeros_like(s.K)
        pe=s.E.embed.pos_enc; pe.extend_pe(torch.zeros(1,tmax,1)); c=pe.pe.size(1)//2; pos=pe.pe[0,c-tmax+1:c+1]
        with torch.inference_mode(): s.P=torch.stack([l.self_attn.linear_pos(pos).view(tmax,s.h,s.d).transpose(0,1).clone() for l in s.L])
        s.sc=pe.xscale; s.q=1/math.sqrt(s.d)
    def step(s, x, t): # x (1,1024) -> (1,1024); t: so khoa da co
        x=s.E.embed.out(x)*s.sc; n=t+1
        for i,l in enumerate(s.L):
            a=l.self_attn; y=l.norm1(x); q=a.linear_q(y).view(s.h,1,s.d); s.K[i,:,t]=a.linear_k(y).view(s.h,s.d); s.V[i,:,t]=a.linear_v(y).view(s.h,s.d)
            r=(torch.bmm(q+a.pos_bias_u.view(s.h,1,s.d),s.K[i,:,:n].transpose(1,2))+torch.bmm(q+a.pos_bias_v.view(s.h,1,s.d),s.P[i,:,s.T-n:].transpose(1,2)))*s.q
            x=x+a.linear_out(torch.bmm(torch.softmax(r,-1),s.V[i,:,:n]).reshape(1,-1)); x=x+l.feed_forward(l.norm2(x))
        return s.E.after_norm(x)
    @torch.inference_mode()
    def infer(s, text, ptext, ptok, emb, k=25, rmax=20, rmin=2, temp=1.0):
        m=s.lm; pt=ptext.size(1); tx=torch.cat([ptext,text],1); n=torch.tensor([tx.size(1)],dtype=torch.int32); te,n=m.encode(m.text_embedding(tx),n)
        e=m.spk_embed_affine_layer(F.normalize(emb,dim=1)).unsqueeze(1); sos=m.llm_embedding.weight[m.sos_eos].reshape(1,1,-1); tid=m.llm_embedding.weight[m.task_id].reshape(1,1,-1)
        x=torch.cat([sos,e,te,tid]+([m.speech_embedding(ptok)] if ptok.size(1) else []),1); lo=int(text.size(1)*rmin); hi=int(text.size(1)*rmax); t=x.size(1); hi=min(hi,s.T-t-1)
        z=torch.zeros((0,0,0,0)); y,ac,_=s.E.forward_chunk(x,offset=0,required_cache_size=-1,att_cache=z,cnn_cache=z,att_mask=torch.tril(torch.ones((1,t,t))).to(torch.bool))
        s.K[:,:,:t]=ac[...,:s.d]; s.V[:,:,:t]=ac[...,s.d:]; y=y[:,-1]; out=[]
        for i in range(hi):
            p,ix=(m.llm_decoder(y).log_softmax(-1).squeeze(0)/temp).softmax(-1).topk(k)
            while True:
                c=ix[p.multinomial(1,replacement=True)].item()
                if c!=m.speech_token_size or i>=lo: break
            if c==m.speech_token_size: break
            out.append(c); y=s.step(m.speech_embedding.weight[c].reshape(1,-1),t); t+=1
        return torch.tensor([out],dtype=torch.int64)
