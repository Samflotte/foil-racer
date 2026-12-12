import cv2, numpy as np, sys
ang=float(sys.argv[1]) if len(sys.argv)>1 else 22
im=cv2.imread('/tmp/w/bras/fond-origine.jpg').astype(np.float32)
H,W=im.shape[:2]
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
V=hsv[...,2].astype(np.float32)
# zone du bras (au-delà de l'épaule)
x0,x1,y0,y1=1318,1392,300,343
reg=np.zeros((H,W),np.uint8); reg[y0:y1,x0:x1]=1
dark=((V<175)&(reg>0)).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(dark)
# garder les morceaux qui touchent la colonne de l'épaule ou sont gros
keep=np.zeros_like(dark)
for i in range(1,n):
    if st[i,cv2.CC_STAT_AREA]>30: keep[lab==i]=1
arm=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
cv2.imwrite('mask.png',arm*255)
print('pixels bras',arm.sum())
# 1) effacer le bras
hole=cv2.dilate(arm,np.ones((7,7),np.uint8))
hole[:, :int(1320+9)]=0   # près du coude : on garde le bras d'origine (raccord)
clean=cv2.inpaint(im.astype(np.uint8),hole,7,cv2.INPAINT_TELEA).astype(np.float32)
# texture de ciel : patch décalé vers le haut (ciel au-dessus du bras)
dy=-60
src=np.roll(im,(dy),axis=0)
soft=cv2.GaussianBlur(hole.astype(np.float32),(0,0),3)[...,None]
tex=src-cv2.GaussianBlur(src,(0,0),6)
clean=clean+tex*soft*0.9
# 2) bras tourné autour de l'épaule
piv=(1320.0,323.0)
M=cv2.getRotationMatrix2D(piv,ang,1.0)
armc=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC)
a=cv2.warpAffine(cv2.GaussianBlur(arm.astype(np.float32),(0,0),0.8),M,(W,H),flags=cv2.INTER_LINEAR)[...,None]
# raccord à l'épaule : on garde l'épaule d'origine (pas de bras tourné avant x0)
xs=np.arange(W)[None,:,None]
a=a*np.clip((xs-piv[0]+2)/6,0,1)
out=clean*(1-a)+armc*a
cv2.imwrite('fond-bras.jpg',out.clip(0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,84])
c0=im[270:380,1240:1420]; c1=out[270:380,1240:1420]
cv2.imwrite('avant-apres.png',cv2.resize(np.hstack([c0,c1]).clip(0,255).astype(np.uint8),None,fx=3.5,fy=3.5,interpolation=cv2.INTER_CUBIC))
