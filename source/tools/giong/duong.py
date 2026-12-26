"""Duong dan chung. GIONG: thu muc lam viec (mo hinh, ma nguon BreezyVoice, tep tam), nam ngoai kho"""
import os; G=os.environ.get('GIONG',r'D:\giong'); HERE=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.abspath(os.path.join(HERE,'..','..','..')); D=lambda *a:os.path.join(G,'viec',*a)
for _d in ('ch','cl'): os.makedirs(D(_d),exist_ok=True)
