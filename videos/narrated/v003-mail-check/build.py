import json,subprocess,re,math
from pathlib import Path
vo=json.load(open('assets/vo/vo-manifest.json'))
t=[];total=.32;media=[];subs=[];srt=[]
def sound(name,file,start,duration,lane,vol,extra=''):
 media.append(f'<audio class="clip" id="{name}" data-start="{start:.3f}" data-duration="{duration:.3f}" data-track-index="{lane}" data-volume="{vol}" src="assets/{file}" {extra}></audio>')
def stamp(v):
 n=round(v*1000)
 return f'00:{n//60000:02}:{n//1000%60:02},{n%1000:03}'
for i,v in enumerate(vo):
 p=f'vo/fast{i}.wav'
 if not Path('assets/'+p).exists():subprocess.run(['ffmpeg','-v','error','-i',v['file'],'-af','atempo=1.2','-ar','48000','assets/'+p],check=True)
 d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/'+p]))
 t.append(round(total,3));sound('voice'+str(i),p,total,d,3,1)
 parts=[]
 for phrase in re.findall('[^，。？]+[，。？]?',v['text']):
  if parts and phrase not in ('第一处，','第二处，','第三处，') and len(parts[-1]+phrase)<19 and not parts[-1].endswith('？'):parts[-1]+=phrase
  else:parts.append(phrase)
 if len(parts)>1 and len(parts[-1])<6:parts[-2:]=[''.join(parts[-2:])]
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(v['text']);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+(.32 if i else 3.38)
T=math.ceil(total+.72)
print(t,T)
Path('renders/V003-zh.srt').write_text(''.join(srt))
sound('music','bgm/City_Pulse.mp3',0,T,2,.103,'data-fade-out="1.4"')
cues={'pop':[.23,1.38,5.54,6.54,7.54,20.7,29.18,38.52,48.4,61.5,62.67,63.9,65.13],'click':[16.17,26.75,35.8,44.75,58.49,66.74],'whoosh-short':[.45,12.71,18.8,28.1,37.6,47.15,60.55,67.05],'error':[8.66,16.63],'typing':[26.82,35.89,58.64],'ping':[27.47,36.94,46.08,59.59],'chime':[67.44],'impact-bass-1':[2.43,51.75],'sparkle':[69.12]}
for i,(name,a) in enumerate(sorted([(k,x) for k in cues for x in cues[k]],key=lambda k:k[1])):
 length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/sfx/'+name+'.mp3']))
 sound('fx'+str(i),'sfx/'+name+'.mp3',a,min(length-.015,1.4 if name in ['sparkle','chime'] else .69),4+i%6,.136)
Path('index.html').write_text(Path('film.tpl').read_text().replace('@@AUDIO@@','\n'.join(media)).replace('@@SUB@@','\n'.join(subs)).replace('@@END@@',str(T)))
