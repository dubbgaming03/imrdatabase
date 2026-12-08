import json,re
m=json.load(open('main.json'));l=json.load(open('lock.json'))
st=m['stamp'];L=m['language_en'];sd=l['skill_derive_des']
MS={101:'ATK Rate',103:'HP Rate',5:'Crit DMG',4:'Crit Rate',7:'Effect Hit',8:'Effect RES',510:'Mastery',11:'Healing Effect',90:'Shield Effect',71:'Tenacity',102:'DEF Rate'}
def text(sk):
    s=sd[str(sk)];t=L['6_%d'%s['describe']['num']];v=s['skill_des']
    t=re.sub(r'</?color[^>]*>','',t)
    def grp(mm):
        idx=[int(x) for x in re.findall(r'\$(\d+)\$',mm.group(0))]
        val=v[idx[-1]-1];val=int(val) if float(val).is_integer() else val
        return f'{val}'+('%' if mm.group(0).endswith('%') else '')
    t=re.sub(r'\$\d+\$%?(?:/\$\d+\$%?)*',grp,t)
    t=t.replace('’',"'").replace('\n\n','\n').strip()
    return t
out={}
for k,v in st.items():
    n=L['%d_%d'%(v['name']['type'],v['name']['num'])]
    if n in out:continue
    out[n]={'q':v['quality'],'ms':MS.get(v['attr'][0]['attributeId'],str(v['attr'][0]['attributeId'])),'d':text(v['skill'][-1]),'id':int(k)}
json.dump(out,open('echoes_game.json','w'),ensure_ascii=False,indent=1)
