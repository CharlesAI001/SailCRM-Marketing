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
 if i==10:parts=['这里有个区别。','客户之前下载到本地的旧文件，还是原来的价格。','要看最新画册，记得点链接。']
 if i==9:parts=['这次打开，看到的就是三百六十九美元。','你没重发，客户也不用翻来翻去找最新版。']
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(v['text']);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+.32
T=math.ceil(total+.72)
print(t,T)
Path('renders/V005-zh.srt').write_text(''.join(srt))
sound('music','bgm/Elegance_in_Motion.mp3',0,T,2,.118,'data-fade-out="1.8"')
cues={'whoosh-short':[.12,4.98,12.23,17.7,23.1,32.04,48.44,61.7,69.73],'click-soft':[20.04,21.4,25.68,35.32,36.93,38.42,42.25,53.7],'pop':[2.17,8.37,10.25,19.12,30.62,46.17,51.21,63.36,67.55],'ping':[22.21,27.14,44.03,55.91],'chime':[58.64,73.42]}
for i,(name,a) in enumerate(sorted([(k,x) for k in cues for x in cues[k]],key=lambda k:k[1])):
 length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/sfx/'+name+'.mp3']))
 sound('fx'+str(i),'sfx/'+name+'.mp3',a,min(length-.015,1.45 if name in ['chime','impact-bass-1'] else .58),4+i%8,.107)
Path('index.html').write_text(Path('film.tpl').read_text().replace('@@AUDIO@@','\n'.join(media)).replace('@@SUB@@','\n'.join(subs)).replace('@@END@@',str(T)))
