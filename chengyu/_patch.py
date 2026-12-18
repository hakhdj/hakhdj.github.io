# -*- coding: utf-8 -*-
import re,sys,io,json
P=sys.argv[1]
s=io.open(P,encoding='utf-8').read()
i=s.index('const GROUPS=[['); j=s.index('/* ===== 艾宾浩斯')
head,body,tail=s[:i],s[i:j],s[j:]
COL={'褒':['防微杜渐','嫉恶如仇','当仁不让','掷地有声','琳琅满目','气象万千','气壮山河','一如既往','交相辉映','声情并茂','蔚为壮观','兴高采烈','灿烂'],
     '贬':['无所不至','笑里藏刀','风言风语','适得其反','事与愿违','满城风雨','恣意妄行','恬不知耻','惨无人道','粉墨登场','包庇']}
CMAP={w:k for k,v in COL.items() for w in v}
REN={'持才放旷':'恃才放旷','纷至踏来':'纷至沓来','细致入\\n微':'细致入微'}
DESC={'应接不暇':'原指景物繁多，来不及观赏。后形容人或事情太多，接待应付不过来。（侧重忙不过来）'}
def clean(e):
    e=re.sub(r'\s*反义词[：:].*$','',e)
    e=re.sub(r'\s*\d{1,3}\s*[\.．、]\s*.*$','',e)
    e=re.sub(r'\s*例句\s*\d*\s*[：:;；]\s*.*$','',e)
    e=re.sub(r'[\s▷◁△○●]*\s*\d{1,3}\s*$','',e)
    e=re.sub(r'(?<=[\u4e00-\u9fa5，。、；：）)．.])\s+\d{1,3}\s+(?=[\u4e00-\u9fa5（(])',' ',e)
    e=re.sub(r'\s+\d{1,3}\s*(?=[（(])',' ',e)
    e=re.sub(r'\s+([，。；：）])',r'\1',e)
    return e.strip()
st={'desc':0,'color':0,'rename':0,'desc_fix':0}
log=[]
def rep(m):
    w,e1,e2,t=m.group(1),m.group(2),m.group(3),m.group(4)
    if w in REN: w=REN[w]; st['rename']+=1
    if w in DESC: e1=DESC[w]; st['desc_fix']+=1
    n=clean(e1)
    if n!=e1: st['desc']+=1; log.append((w,e1,n))
    e1=n
    if w in CMAP and t=='中': t=CMAP[w]; st['color']+=1
    return '["%s","%s","%s","%s"]'%(w,e1,e2,t)
nb=re.sub(r'\["([^"]+)","([^"]*)","([^"]*)","(褒|贬|中)"\]',rep,body)
assert nb.count('"]')>1000
io.open(P,'w',encoding='utf-8').write(head+nb+tail)
print(json.dumps(st,ensure_ascii=False))
for w,a,b in log[:5]: print(' ',w,'| 旧:',a,'| 新:',b)
