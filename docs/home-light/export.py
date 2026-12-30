from pathlib import Path
import json,subprocess as sp,sys,os
os.chdir(Path(__file__).parent)
films=json.load(open('films.json'))
def export(i):
 slug,name,q,cover,steps=films[i]
 source=f'../../public/media/sailcrm-{slug}-vo.mp4'
 duration=float(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',source]))
 track=f'layers/{i}.txt'
 with open(track,'w') as f:
  for j,(t,label) in enumerate(steps):
   print(f"file '{i}-{j}.png'\nduration {steps[j+1][0]-t if j+1<len(steps) else duration-t}",file=f)
  print(f"file '{i}-{j}.png'",file=f)
 fx=[]
 def grade(when,keep):
  fx.append('[0:v]split='+str(len(keep)+1)+'[base]'+''.join(f'[r{j}]' for j in range(len(keep))))
  fx.append(f"[base]format=rgb24,lut3d=ui.cube:enable='{when}',format=yuv420p[g0]")
  for j,(box,first,last) in enumerate(keep):
   w,h,x,y=box
   mask=""
   if i==0 and j==0:
    mask=",format=yuva420p,geq=lum='lum(X,Y)':cb='cb(X,Y)':cr='cr(X,Y)':a='st(0,clip((N-626)/7,0,1)-clip((N-706)/10,0,1));255*clip(65-hypot(X-128+30*ld(0),Y-113+26*ld(0)),0,1)'"
   fx.append(f'[r{j}]crop={w}:{h}:{x}:{y}{mask}[part{j}]')
   fx.append(f"[g{j}][part{j}]overlay={x}:{y}:enable='between(n,{first},{last})'[g{j+1}]")
  return f'[g{len(keep)}]'
 if i==0:
  v=grade('between(n,116,274)+between(n,419,798)+between(n,1398,1887)',[((234,216,182,184),421,795),((1692,694,114,324),1786,1887)])
  fx+=['movie=../../public/media/hero-dawn-voyage.mp4,fps=30,scale=1920:1080,tpad=stop_mode=clone:stop_duration=2[sea]','movie=layers/brand.png[title]','[sea][title]overlay,format=yuva420p,fade=t=in:st=0:d=0.36:alpha=1,setpts=PTS+62.85/TB[closing]',v+'[closing]overlay=eof_action=pass[end]']
  v='[end]'
 elif i==3:
  v=grade('lte(n,746)+between(n,1008,1226)+gte(n,1677)',[((1144,854,680,142),428,603),((1202,862,618,132),604,746),((1120,1080,0,0),1008,1226),((800,116,1120,0),1008,1226),((800,62,1120,1018),1008,1226),((104,902,1816,116),1008,1226)])
 elif i==5:
  v=grade('between(n,211,578)+between(n,1296,1930)',[((776,310,1056,214),212,578),((828,872,94,144),1308,1557)])
 else:
  source=f'../light-films/{slug}-light.mp4'
  v='[0:v]'
 fx.append(v+'scale=1760:990:flags=lanczos,pad=1920:1080:80:88:color=0xf6f9fd[framed]')
 fx.append('[framed][1:v]overlay=0:0[out]')
 out=f'V{i+1}-{slug}-light.mp4'
 print(out,flush=True)
 sp.run(['ffmpeg','-loglevel','error','-y','-i',source,'-f','concat','-safe','0','-i',track,'-filter_complex_threads','5','-filter_complex',';'.join(fx),'-map','[out]','-map','0:a:0','-c:a','copy','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',out],check=True)
 sp.run(['ffmpeg','-v','error','-ss',str(cover),'-i',out,'-frames:v','1','-q:v','2','-y',f'{slug}.jpg'],check=True)
for a in sys.argv[1:]:export(int(a)-1)
