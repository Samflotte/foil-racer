import math, json, sys
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f=ImageFont.truetype(F,18); fs=ImageFont.truetype(F,14); ft=ImageFont.truetype(F,22)
P=[[-4,-15,-4,4],[-3,-12,0,-12],[-3,-9,0,-9],[-3,-6,0,-6],[-3,-2,0,-2],[-3,1,0,1],[-4,150,-4,4],[-4,150,36,149],[36,149,68,138],[68,138,93,111]]
def carte(titre, pts, arr, boat=None, W=640, H=520):
    im=Image.new('RGB',(W,H),(190,235,235)); d=ImageDraw.Draw(im)
    # repère : x vers la droite de l'image, z vers le HAUT de l'image (comme vu du ciel, côté caméra au départ : +z à droite du coureur)
    x0,x1,z0,z1=-20,180,-70,100; sc=min((W-40)/(x1-x0),(H-80)/(z1-z0))
    T=lambda x,z:(20+(x-x0)*sc, 50+(z-z0)*sc)
    for a,b,c,e in P: d.line([T(a,b),T(c,e)],fill=(120,80,40),width=4)
    allp=[(0,0)]+pts+[arr]
    d.line([T(*p) for p in allp],fill=(30,60,160),width=3)
    for i,p in enumerate(pts):
        x,y=T(*p); d.ellipse((x-9,y-9,x+9,y+9),fill='white',outline='black'); d.text((x-5,y-9),str(i+1),fill='black',font=fs)
    x,y=T(*arr); d.line([(x-10,y-10),(x+10,y+10)],fill='black',width=4); d.text((x+8,y-4),'arrivée',fill='black',font=fs)
    x,y=T(0,0); d.text((x+6,y+2),'départ',fill='black',font=fs)
    if boat:
        d.line([T(*p) for p in boat],fill=(230,60,40),width=4); x,y=T(*boat[len(boat)//2]); d.text((x-30,y-26),'bateau',fill=(200,40,30),font=f)
    L=sum(math.dist(allp[i],allp[i+1]) for i in range(len(allp)-1))
    d.text((10,8),f'{titre} : {len(pts)} bouées, {L:.0f} m',fill='black',font=ft)
    return im
old=carte('Course 1 avant (1r)',[(51,36),(107,20),(117,-31),(71,-56),(35,-48),(12,-30)],(40,-8),
          boat=[(104-0.82*a*0+ (-0.755)*s, -90+0.656*0) for s in []] or None)
# bateau 1s : arc d'approche puis ligne droite
A=(32,30);B=(122,36);Lg=math.dist(A,B);ux,uz=(B[0]-A[0])/Lg,(B[1]-A[1])/Lg;nx,nz=-uz,ux
qx,qz=A[0]+ux*0.25*Lg+nx*12,A[1]+uz*0.25*Lg+nz*12;R=30;bp=[]
for s in range(45,-1,-3):
    th=s/R; bp.append((qx-ux*R*math.sin(th)+nx*R*(1-math.cos(th)),qz-uz*R*math.sin(th)+nz*R*(1-math.cos(th))))
for a in range(0,110,5): bp.append((qx+ux*a,qz+uz*a))
new=carte('Course 1 après (1s)',[(32,30),(122,36),(145,13),(136,-24),(100,-41),(64,-44),(35,-32),(20,-11)],(44,6),boat=bp)
out=Image.new('RGB',(1300,560),'white'); out.paste(old,(0,30)); out.paste(new,(660,30))
ImageDraw.Draw(out).text((10,4),'Vue du ciel (marron : pontons de l\'hôtel ; rouge : route du bateau, il arrive du large puis longe la ligne droite à 12 m)',fill='black',font=fs)
out.save(sys.argv[1])
