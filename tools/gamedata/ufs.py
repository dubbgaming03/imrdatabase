import struct,subprocess,tempfile,os,sys
LZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'lz4')
def lz4(b,size):
    with tempfile.TemporaryDirectory() as t:
        a=os.path.join(t,'i');o=os.path.join(t,'o');open(a,'wb').write(b)
        subprocess.run([LZ,a,o,str(size)],check=False);return open(o,'rb').read()
def cstr(d,i):
    j=d.index(b'\0',i);return d[i:j].decode(),j+1
def read(path):
    d=open(path,'rb').read()
    sig,i=cstr(d,0);ver=struct.unpack('>I',d[i:i+4])[0];i+=4
    _,i=cstr(d,i);_,i=cstr(d,i)
    size,csz,usz,flags=struct.unpack('>QIII',d[i:i+20]);i+=20
    if ver>=7: i=(i+15)//16*16
    if flags&0x80: bi=d[len(d)-csz:]
    else: bi=d[i:i+csz];i+=csz
    if flags&0x200: i=(i+15)//16*16
    ct=flags&0x3f
    info=lz4(bi,usz) if ct in(2,3) else bi
    j=16;nb=struct.unpack('>I',info[j:j+4])[0];j+=4;blocks=[]
    for _ in range(nb):
        u,c,fl=struct.unpack('>IIH',info[j:j+10]);j+=10;blocks.append((u,c,fl))
    nn=struct.unpack('>I',info[j:j+4])[0];j+=4;nodes=[]
    for _ in range(nn):
        off,sz,st=struct.unpack('>QQI',info[j:j+20]);j+=20;nm,j=cstr(info,j);nodes.append((nm,off,sz))
    out=bytearray()
    for u,c,fl in blocks:
        b=d[i:i+c];i+=c;t=fl&0x3f
        out+= lz4(b,u) if t in(2,3) else b
    return nodes,bytes(out)
if __name__=='__main__':
    n,d=read(sys.argv[1]);print(n[:10],len(d))
