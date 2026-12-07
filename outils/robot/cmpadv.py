import sys,json
rs=[json.loads(l) for l in sys.stdin if l.startswith('{')]
ok=[r for r in rs if r['chutes']==0 and r['joueur'] and r['joueur']<85]
d=[r['joueur']-min(t for n,t,*_ in r["adv"]) for r in ok]
pl=[1+sum(1 for n,t,*_ in r["adv"] if t<r['joueur']) for r in ok]
print('runs ok %d/%d robot moy %.1f | écart robot-meilleur moy %.1f | places %s' % (len(ok),len(rs),sum(r['joueur'] for r in ok)/len(ok),sum(d)/len(d),pl))
adv={}
for r in rs:
  for n,t,*_ in r["adv"]: adv.setdefault(n,[]).append(t)
print(' adv médianes: '+' '.join('%s %.1f' % (n, sorted(v)[len(v)//2]) for n,v in adv.items()))
