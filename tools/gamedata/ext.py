import sys,re,struct,json,ufs,lb
path,out,want=sys.argv[1],sys.argv[2],sys.argv[3]
if path.endswith('.bin'):d=open(path,'rb').read()
else:_,d=ufs.read(path)
res={};i=0
while True:
    i=d.find(b'\x1bLuaS',i)
    if i<0:break
    try:
        F=lb.load(d,i);s=(F['src'] or b'').decode('utf8','replace')
        if '/config/gp/' in s or ('/config/' in s and '/kr/' not in s):
            nm=s.split('/')[-1][:-4]
            if re.fullmatch(want,nm):
                v=lb.tolist(lb.run(F));v=v.get('data',v) if isinstance(v,dict) else v
                res[nm]=v;print(nm,s[-60:],len(v) if v else 0,flush=True)
    except Exception as e:
        print('ERR',i,e,flush=True)
    i+=5
json.dump(res,open(out,'w'),ensure_ascii=False)
