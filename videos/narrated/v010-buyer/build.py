from pathlib import Path
import json,subprocess,re,math
num=Path.cwd().name[:4].upper()
vo=json.load(open('assets/vo/vo-manifest.json'))
if len(vo)!=12 or any(v.get('speaker')!='zh-CN-YunxiNeural' for v in vo) or [v['text'] for v in vo]!=Path('script.txt').read_text().splitlines():
 raise SystemExit('请按 V007 的云希配音流程更新旁白后再构建。')
t=[];total=.32;media=[];subs=[];srt=[]
def sound(name,file,start,duration,lane,vol,extra=''):
 media.append(f'<audio class="clip" id="{name}" data-start="{start:.3f}" data-duration="{duration:.3f}" data-track-index="{lane}" data-volume="{vol}" src="assets/{file}" {extra}></audio>')
def stamp(v):
 n=round(v*1000)
 return f'00:{n//60000:02}:{n//1000%60:02},{n%1000:03}'
for i,v in enumerate(vo):
 p=f'vo/fast{i}.wav'
 if not Path('assets/'+p).exists() or Path('assets/'+p).stat().st_mtime < Path(v['file']).stat().st_mtime:subprocess.run(['ffmpeg','-y','-v','error','-i',v['file'],'-af','atempo=1.2','-ar','48000','assets/'+p],check=True)
 d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/'+p]))
 t.append(round(total,3));sound('voice'+str(i),p,total,d,3,1)
 parts=[];text=v['text']
 for phrase in re.findall('[^，。？！]+[，。？！]?',text):
  if parts and (len(parts[-1])<6 or (len(parts[-1]+phrase)<=20 and not parts[-1].endswith(('？','。')))):parts[-1]+=phrase
  else:parts.append(phrase)
 if len(parts)>1 and len(parts[-1])<6:parts[-2:]=[''.join(parts[-2:])]
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(text);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+.32
T=math.ceil(total+.87)
print(num,t,T);Path('renders/timing.json').write_text(json.dumps(t+[T]))
Path('renders/'+num+'-zh.srt').write_text(''.join(srt))
music=next(Path('assets/bgm').glob('*.mp3'))
sound('music',str(music.relative_to('assets')),0,T,2,.165 if num=='V007' else .106,'data-fade-out="1.6"')
if not Path('film.tpl').exists():quit()
s=Path('film.tpl').read_text()
style,body,js=s.split('%%%')
cues=json.loads(Path('cues.json').read_text())
for i,(a,k) in enumerate(sorted(cues)):
 sound('fx'+str(i),'sfx/'+k+'.mp3',a,{'chime':1.6,'ping':.62,'whoosh-short':.48,'whoosh':.49,'click':.30,'click-soft':.26,'notification':1.2,'impact-bass-1':.72,'pop':.48,'typing':.72}.get(k,.36),4+i%7,.126)
s=Path('shell.tpl').read_text()
for k,v in dict(NUM=num,STYLE=style,BODY=body,JS=js,TIMES=json.dumps(t),END=T,SUB='\n'.join(subs),AUDIO='\n'.join(media)).items():s=s.replace('@@'+k+'@@',str(v))
Path('index.html').write_text(s)
