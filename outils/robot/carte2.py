import math, sys
sys.argv=[sys.argv[0],'/dev/null']
exec(open('/tmp/w/carte.py').read().split("old=carte(")[0])
A=(36,40);B=(88,52);Lg=math.dist(A,B);ux,uz=(B[0]-A[0])/Lg,(B[1]-A[1])/Lg;nx,nz=-uz,ux
qx,qz=A[0]+ux*0.4*Lg+nx*12,A[1]+uz*0.4*Lg+nz*12;R=30;bp=[]
for s in range(45,-1,-3):
    th=s/R; bp.append((qx-ux*R*math.sin(th)+nx*R*(1-math.cos(th)),qz-uz*R*math.sin(th)+nz*R*(1-math.cos(th))))
for a in range(0,120,5): bp.append((qx+ux*a,qz+uz*a))
im=carte('Course 2 (1t)',[(36,40),(88,52),(134,56),(166,40),(132,2),(84,-14),(45,8),(96,27)],(124,29),boat=bp)
im.save('/tmp/w/shots/carte2.png')
