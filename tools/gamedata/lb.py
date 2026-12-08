import struct
class R:
    def __init__(s,d,i=0):s.d=d;s.i=i
    def b(s):v=s.d[s.i];s.i+=1;return v
    def u4(s):v=struct.unpack_from('<I',s.d,s.i)[0];s.i+=4;return v
    def i4(s):v=struct.unpack_from('<i',s.d,s.i)[0];s.i+=4;return v
    def q(s):v=struct.unpack_from('<q',s.d,s.i)[0];s.i+=8;return v
    def f(s):v=struct.unpack_from('<d',s.d,s.i)[0];s.i+=8;return v
    def s(s):
        n=s.b()
        if n==0xFF:n=s.u4()
        if n==0:return None
        v=s.d[s.i:s.i+n-1];s.i+=n-1;return v
def func(r):
    F={}
    F['src']=r.s();r.i4();r.i4();F['np']=r.b();r.b();r.b()
    n=r.u4();F['code']=list(struct.unpack_from('<%dI'%n,r.d,r.i));r.i+=4*n
    n=r.u4();K=[]
    for _ in range(n):
        t=r.b()
        if t==0:K.append(None)
        elif t==1:K.append(bool(r.b()))
        elif t==3:K.append(r.f())
        elif t==0x13:K.append(r.q())
        elif t in(4,0x14):x=r.s();K.append(x.decode('utf8','replace') if x is not None else '')
        else:raise ValueError('ktype %d'%t)
    F['k']=K
    n=r.u4();r.i+=2*n
    n=r.u4();F['p']=[func(r) for _ in range(n)]
    n=r.u4();r.i+=4*n
    n=r.u4()
    for _ in range(n):r.s();r.i4();r.i4()
    n=r.u4()
    for _ in range(n):r.s()
    return F
def load(d,i=0):
    r=R(d,i);assert d[i:i+4]==b'\x1bLua';r.i+=4+1+1+6+4+8+8
    r.b();return func(r)
class T(dict):pass
def run(F):
    reg=[None]*256;K=F['k'];code=F['code'];pc=0
    rk=lambda x:K[x&255] if x&256 else reg[x]
    while pc<len(code):
        ins=code[pc];pc+=1;op=ins&63;A=(ins>>6)&255;C=(ins>>14)&511;B=(ins>>23)&511;Bx=ins>>14;sBx=Bx-131071
        if op==0:reg[A]=reg[B]
        elif op==1:reg[A]=K[Bx]
        elif op==2:reg[A]=K[code[pc]>>6];pc+=1
        elif op==3:
            reg[A]=bool(B)
            if C:pc+=1
        elif op==4:
            for j in range(A,A+B+1):reg[j]=None
        elif op==6:reg[A]=None
        elif op==7:reg[A]=reg[B].get(rk(C)) if isinstance(reg[B],dict) else None
        elif op==10:reg[A][rk(B)]=rk(C)
        elif op==11:reg[A]=T()
        elif op==8 or op==9:pass
        elif op==25:reg[A]=-rk(B)
        elif op==30:pc+=sBx
        elif op==43:
            if C==0:C=code[pc]>>6;pc+=1
            n=B if B else 0
            for j in range(1,n+1):reg[A][(C-1)*50+j]=reg[A+j]
        elif op==44:reg[A]=None
        elif op==38:return reg[A] if B!=1 else None
        elif op==36:reg[A]=None
        elif op==5:reg[A]=None
        else:raise ValueError('op %d at %d'%(op,pc))
def tolist(v):
    if isinstance(v,dict):
        ks=list(v.keys())
        if ks and all(isinstance(k,int) for k in ks) and sorted(ks)==list(range(1,len(ks)+1)):return [tolist(v[k]) for k in sorted(ks)]
        return {str(k):tolist(x) for k,x in v.items()}
    return v
