import json,sys,statistics as st
pre=sys.argv[1]
for k in ['entrainement','course1','course2']:
    for f in sys.argv[2:]:
        rows=[json.loads(l) for l in open(f'/tmp/prof/{pre}_{f}_{k}.txt') if l.startswith('{')]
        clean=[r for r in rows if r['chutes']==0]
        j=[r['joueur'] for r in clean]
        gap=[r['joueur']-min(a[1] for a in r['adv']) for r in clean if r['adv']]
        pl=[1+sum(a[1]<r['joueur'] for a in r['adv']) for r in clean if r['adv']]
        pumps=[r['pumps'] for r in clean]
        print(k,f,'n',len(clean),'moy',round(st.mean(j),2),'med',round(st.median(j),2),'min',min(j),'ecart moy',round(st.mean(gap),2) if gap else '-','places',sorted(pl),'pompes',round(st.mean(pumps),1))
