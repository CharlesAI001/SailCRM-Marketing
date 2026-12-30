import colorsys
def grade(r,g,b):
 h,s,v=colorsys.rgb_to_hsv(r,g,b)
 y=.25*r+.63*g+.12*b
 # Indigo ink to cool paper
 a=min(1,max(0,(y-.030)/.88))
 a=a**.89
 base=[.978-.934*a,.993-.894*a,1-.807*a]
 c=v-min(r,g,b)
 if c<.015:return base
 w=min(1,max(0,(c-.015)/.22))
 hue=h*360
 if hue<48 and hue>25:h=.09
 if 150<hue<180:h=.46
 if 185<hue<260:h=.61
 bright=max(0,min(1,(v-.12)/.56))
 val=(1-bright)*.98+bright*(.48 if 40<hue<190 else .77)
 sat=.84*bright+.06
 if 206<hue<260 or hue<16 or hue>330:
  sat*=.49 if v<.72 else .49+.51*min(1,(v-.72)/.18)
  val=max(val,.94-.2*max(0,(v-.72)/.28))
 if 194<hue<305 and s>.47:
  val=.99
  sat=min(sat,.38)
 ink=colorsys.hsv_to_rgb(h,sat,val)
 return [x*(1-w)+z*w for x,z in zip(base,ink)]
with open('ui.cube','w') as f:
 n=33
 print('LUT_3D_SIZE',n,file=f)
 for b in range(n):
  for g in range(n):
   for r in range(n):
    print('%.5f %.5f %.5f'%tuple(grade(r/32,g/32,b/32)),file=f)
