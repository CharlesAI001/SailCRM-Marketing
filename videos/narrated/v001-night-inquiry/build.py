import re,json,subprocess,math
from pathlib import Path
vo=json.load(open('assets/vo/vo-manifest.json'))
s=Path('../../v001-night-inquiry/index.html').read_text()
times=[];total=.36;audio='';caps=''
for i,item in enumerate(vo):
 t=round(total,3);d=item['duration'];times.append(t);total+=d+.38
 audio+=f'<audio class="clip" id="vo{i}" data-start="{t}" data-duration="{d}" data-track-index="13" data-volume="1" src="{item["file"]}"></audio>\n'
 lines=re.findall('[^，。？]+[，。？]?',item['text'])
 pieces=[];x=''
 for line in lines:
  if len(x)+len(line)>20 and x: pieces.append(x);x=''
  x+=line
 if len(x)<6 and pieces:pieces[-1]+=x
 else:pieces.append(x)
 cur=t
 for line in pieces:
  end=cur+d*len(line)/len(item['text'])
  caps+=f'<div class="caption" data-in="{cur:.3f}" data-out="{end:.3f}"><span>{line.rstrip("，。")}</span></div>\n'
  cur=end
T=math.ceil(total+1)
def at(i,f=0):return round(times[i]+vo[i]['duration']*f,3)
A,B,C,D=[round(at(i)-.25,3) for i in (2,4,8,11)]
print(times,T,A,B,C,D)
for dest,src,length in [('night','s1-midnight-office',A+.65),('dawn','s5-dawn-voyage',T-D+.56)]:
 subprocess.run(['ffmpeg','-v','error','-y','-i',f'assets/{src}.mp4','-vf',f'setpts={length/4.93}*PTS,fps=30','-an','-c:v','libx264','-preset','veryfast','-crf','16',f'assets/{dest}.mp4'],check=True)
s=s.replace('</head>','''<link rel="stylesheet" href="assets/motion-kit.css"><script src="assets/motion-kit.js"></script>
<style>
#style .grid,#demo .grid,#morning .grid{transform:scale(.925);transform-origin:top center}
#style,#demo,#morning{padding-top:52px}
#follow{top:114px!important}
#end{opacity:1}
#finale{position:absolute;inset:0;opacity:0;background:#071328}
.caption{position:absolute;bottom:28px;width:100%;text-align:center;opacity:0;z-index:99}
.caption span{display:inline-block;color:white;background:#05152de8;border-radius:18px;padding:10px 35px 14px;font:650 42px N}
#intro .clock{margin-top:48px}
#take .pill{margin-top:27px!important}
#report{margin-top:22px;color:#1755be;font-size:33px}
#alert{margin-top:40px!important}
</style></head>''')
s=s.replace('data-duration="40"',f'data-duration="{T}"').replace('s1-midnight-office.mp4" data-start="0" data-duration="5"',f'night.mp4" data-start="0" data-duration="{A+.55}"').replace('<video id="ship"','<div id="finale"><video id="ship"').replace('s5-dawn-voyage.mp4" data-start="35" data-duration="5"',f'dawn.mp4" data-start="{D-.52:.3f}" data-duration="{T-D+.52:.3f}"')
s=s.replace('<div id="sweep"></div>','</div>'+caps+audio).replace('data-volume="0.65"','data-volume="0.12"').replace('data-volume="0.29"','data-volume="0.13"')
s=s.replace('本人已接管，AI 暂停回复</div>','本人已接管，AI 暂停回复</div><div id="report">下一步　核实印刷费后，由 Leo 报价</div>')
mapping={5:A,5.24:A+.5,5.49:A+1,5.8:at(2,.52),6.42:at(3,.1),7.36:at(3,.45),8.32:at(3,.68),6.7:at(3,.18),7.8:at(3,.51),8.9:at(3,.73),10:B-1.18,12:B,12.15:B+.25,12.3:B+.52,12.78:at(4,.09),14.48:at(4,.31),15.45:at(4,.6),17.5:at(5),19:at(5,.47),21:at(6,.04),23.55:at(7,.29),25.75:at(7,.65),15.96:at(4,.83),17.84:at(5,.16),21.35:at(6,.21),21.8:at(6,.42),26.08:at(7,.77),26.66:at(7,.89),18.35:at(5,.23),18.61:at(5,.23)+.26,28.5:C,28.72:C+.38,29.12:at(8,.55),30.42:at(9,.24),31.62:at(10),32.52:at(9,.61),35:D,35.25:D+.32,36.6:at(11,.52),37.76:T-1.42,39.65:T-.4,4.65:A-.38,11.65:B-.3,28.15:C-.4,34.65:D-.45}
def value(x):return str(round(mapping.get(float(x),float(x)),3))
s=re.sub(r'(<audio id="fx\d+"[^>]+data-start=")([\d.]+)',lambda m:m[1]+value(m[2]),s)
s=s.replace('sfx/whoosh.mp3" data-start="'+value('28.15'),'sfx/sparkle.mp3" data-start="'+value('28.15')).replace('sfx/whoosh.mp3" data-start="'+value('11.65'),'sfx/whoosh-short.mp3" data-start="'+value('11.65'))
a,b=s.split('function wipe(')
b=b[b.index("rise('.clock'"):]
b=re.sub(r'(?<=[,(\[:])\d+(?:\.\d+)?(?=[,\)\]}])',lambda m:value(m[0]),b)
b=re.sub(r'wipe\(.*?\);','',b)
b=b.replace("rise('#end .brand'", "rise('#report',"+str(at(10,.41))+");rise('#end .brand'")
trans='''
const fx=SailMotionKit.transitions, sel=x=>document.querySelector(x)
const A=%s,B=%s,C=%s,D=%s
fx.radialIris(tl,sel('#style'),{at:A-.44,duration:1.04,cx:17,cy:73,ease:'power2.inOut'})
tl.to('#intro',{scale:1.11,opacity:.3,duration:.81},A-.42)
fx.verticalSplitReveal(tl,sel('#demo'),{at:B-.45,duration:.97,ease:'power3.inOut'})
tl.fromTo('#style .grid',{scale:.925},{scale:.79,duration:.72},B-.52)
fx.dofFocusPull(tl,sel('#film'),{at:C-.56,duration:1.12,peakMist:.83,mistColor:'#fff'})
tl.to('#demo .grid',{y:-70,opacity:0,duration:.53},C-.56)
tl.set('#morning',{opacity:1},C)
fx.wipeReveal(tl,sel('#finale'),{direction:'up',at:D-.52,duration:1.12,ease:'power2.inOut'})
tl.to('#morning',{y:-150,duration:.9,ease:'power2.inOut'},D-.52)
tl.to('#alert',{scale:1.035,duration:.46,yoyo:true,repeat:1},6.8)
tl.to('#voice .pill',{backgroundColor:'#147261',duration:.8,repeat:1,yoyo:true},14.7)
tl.to('#info .rule:nth-child(4),#info .rule:nth-child(5)',{backgroundColor:'#dcefff',duration:.55,stagger:.18,repeat:1,repeatDelay:1.25,yoyo:true},45.1)
tl.to('#brief .rule',{backgroundColor:'#ddf9f2',duration:.6,repeat:1,repeatDelay:1.3,yoyo:true},60)
document.querySelectorAll('.caption').forEach(e=>tl.set(e,{opacity:1},+e.dataset.in).set(e,{opacity:0},+e.dataset.out))
'''%(A,B,C,D)
Path('index.html').write_text(a+trans+b)
