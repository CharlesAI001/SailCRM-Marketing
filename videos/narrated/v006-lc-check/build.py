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
 if i==0:parts=['四万八千五百美元的订单，金额一分没错。','可这批货，还能按时装船吗？']
 if i==6:parts=['再看黄灯。','装箱单上，毛重是一千二百公斤。','提单草稿上，却多了零点二公斤。']
 if i==10:parts=['现在就能找工厂确认，','能不能提前验货，赶上船期。','要是赶不上，尽早联系客户商量改证。']
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(v['text']);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+.32
T=math.ceil(total+.72)
print(t,T)
Path('renders/V006-zh.srt').write_text(''.join(srt))
sound('music','bgm/Forward_Momentum.mp3',0,T,2,.119,'data-fade-out="1.65"')
cues={'whoosh-short':[6.14,12.78,18.56,27.31,33.77,49.9,53.21,59.29,66.71,74.66],'impact-bass-1':[.06,13.17,53.75,63.77],'click-soft':[19.6,26.3,50.11,67.71,71.57],'pop':[20.5,21.31,22.17,23.17,24.18,25.08,35.67,37.36,41.58,44.5,55.96,60.56],'key-press':[round(a+i*.11,2) for a in (.34,7.31,10.4,56.1,61.13) for i in range(6)],'ping':[28.11,31.28,34.56,40.12,45.73,58.26],'error':[53.79],'chime':[76.51]}
for i,(name,a) in enumerate(sorted([(k,x) for k in cues for x in cues[k]],key=lambda k:k[1])):
 length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/sfx/'+name+'.mp3']))
 sound('fx'+str(i),'sfx/'+name+'.mp3',a,min(length-.015,1.45 if name in ['chime','impact-bass-1'] else .58),4+i%8,.107)
Path('index.html').write_text(Path('film.tpl').read_text().replace('@@AUDIO@@','\n'.join(media)).replace('@@SUB@@','\n'.join(subs)).replace('@@END@@',str(T)))
