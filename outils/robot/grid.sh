# grid.sh <html> <json> : résumé course 1 sur 8 graines
node $(dirname $0)/bot.cjs $1 771,772,773,774,775,776,777,778 "$2" | python3 -c "
import sys,json
rs=[json.loads(l) for l in sys.stdin if l.startswith('{')]
for k in ['entrainement','course1']:
  R=[r for r in rs if r['key']==k]
  ok=[r for r in R if r['chutes']==0 and r['joueur']]
  if not R: continue
  s='%s: sans chute %d/%d' % (k,len(ok),len(R))
  if ok: s+=' robot moy %.1f (min %.1f max %.1f)' % (sum(r['joueur'] for r in ok)/len(ok), min(r['joueur'] for r in ok), max(r['joueur'] for r in ok))
  if k=='course1':
    adv={}
    for r in R:
      for n,t in r['adv']: adv.setdefault(n,[]).append(t)
    s+=' | adv: '+' '.join('%s %.1f' % (n, sorted(v)[len(v)//2]) for n,v in adv.items())
    best=[min(t for n,t in r['adv']) for r in ok]
    if ok: s+=' | écart robot - meilleur adv (moy) %.1f' % (sum(r['joueur']-b for r,b in zip(ok,best))/len(ok))
  print(s)
"
