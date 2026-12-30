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
  if parts and phrase not in ('现在，','客户说，') and len(parts[-1]+phrase)<19 and not parts[-1].endswith('？'):parts[-1]+=phrase
  else:parts.append(phrase)
 if len(parts)>1 and len(parts[-1])<6:parts[-2:]=[''.join(parts[-2:])]
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(v['text']);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+.32
T=math.ceil(total+.72)
print(t,T)
Path('renders/V002-zh.srt').write_text(''.join(srt))
sound('music','bgm/futuristic-smart-home.mp3',0,T,2,.12,'data-fade-out="1.4"')
for i,(name,a) in enumerate([('impact-bass-1',.16),('whoosh-short',t[1]-.26),('pop',t[1]+1),('whoosh',t[2]-.4),('click',t[2]+3),('ping',t[4]-.18),('pop',t[4]+2),('pop',t[4]+2.26),('pop',t[4]+2.52),('chime',t[5]+3),('click',t[6]+.28),('whoosh-short',t[6]+.34),('click',t[8]-.52),('click',t[9]+.28),('whoosh-short',t[9]+.39),('chime',t[10]+1.78),('whoosh',t[11]-.45)]):
 sound('fx'+str(i),'sfx/'+name+'.mp3',a,1.3 if name in ('ping','chime','impact-bass-1') else .35,5+i%5,.12)
for src,dest,dur in [('s1-executive-ledger-night','desk',t[1]+1),('s5-night-container-harbor','port',T-t[11]+.7)]:
 if not Path('assets/'+dest+'.mp4').exists():
  subprocess.run(['ffmpeg','-v','error','-i','assets/'+src+'.mp4','-an','-vf',f'setpts={max(1,dur/5.9)}*PTS,fps=30','-g','30','-c:v','libx264','-crf','16','-preset','veryfast','assets/'+dest+'.mp4'],check=True)
s=Path('film.tpl').read_text()
for k,v in dict(END=T,START=t[11]-.6,LENGTH=round(T-t[11]+.6,3),OPEN=t[1]+.8,AUDIO='\n'.join(media),SUB='\n'.join(subs),TIMES=json.dumps(t)).items():s=s.replace('@@'+k+'@@',str(v))
Path('index.html').write_text(s)
