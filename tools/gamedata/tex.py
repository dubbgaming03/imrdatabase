import struct,sys
from PIL import Image
d=open('crest.bin','rb').read();SER=1099736
def find(name):
    nb=struct.pack('<I',len(name))+name.encode();i=0
    while True:
        i=d.find(nb,i,SER)
        assert i>=0,name
        j=d.find(b'archive:/',i,SER)
        if 0<j-i<260:
            p=j-4;size=struct.unpack_from('<I',d,p-4)[0];off=struct.unpack_from('<I',d,p-8)[0]
            if size==10816:return off,size,None
        i+=1
def c565(c):return ((c>>11&31)*255//31,(c>>5&63)*255//63,(c&31)*255//31)
def dxt5(b,w,h):
    im=Image.new('RGBA',(w,h));px=im.load();k=0
    for by in range(0,h,4):
        for bx in range(0,w,4):
            blk=b[k:k+16];k+=16
            a0,a1=blk[0],blk[1];ab=int.from_bytes(blk[2:8],'little')
            al=[a0,a1]+([(a0*(7-i)+a1*i)//7 for i in range(1,7)] if a0>a1 else [(a0*(5-i)+a1*i)//5 for i in range(1,5)]+[0,255])
            c0,c1=struct.unpack_from('<HH',blk,8);cb=struct.unpack_from('<I',blk,12)[0]
            p0,p1=c565(c0),c565(c1)
            cs=[p0,p1,tuple((2*a+b)//3 for a,b in zip(p0,p1)),tuple((a+2*b)//3 for a,b in zip(p0,p1))]
            for t in range(16):
                x,y=bx+t%4,by+t//4
                if x<w and y<h:px[x,y]=cs[(cb>>(2*t))&3]+(al[(ab>>(3*t))&7],)
    return im
def get(name,w=104,h=104):
    off,size,_=find(name)
    b=d[SER+off:SER+off+size]
    return dxt5(b,w,h).transpose(Image.FLIP_TOP_BOTTOM)
if __name__=='__main__':
    for n in sys.argv[1:]:
        print(n,find(n)[:2]);get(n).save(n+'.png')
