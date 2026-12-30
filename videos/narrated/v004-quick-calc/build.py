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
 if i==6:parts=['一箱占零点零六立方米。','三百箱加起来，就是十八立方米。']
 if i==8:parts=['叠六层，正好三百箱。','按这组尺寸，空间够用。','出货前，还要核实重量和堆码限制。']
 if i==10:parts=['现在，历史报价、人民币单价、','装柜估算和通话时间，全都对上了。']
 start=total
 for phrase in parts:
  end=start+d*len(phrase)/len(v['text']);line=phrase.rstrip('，。')
  subs.append(f'<div class="sub" data-a="{start:.3f}" data-b="{end:.3f}"><span>{line}</span></div>')
  srt.append(f'{len(subs)}\n{stamp(start)} --> {stamp(end)}\n{line}\n\n');start=end
 total+=d+.32
T=math.ceil(total+.72)
print(t,T)
Path('renders/V004-zh.srt').write_text(''.join(srt))
sound('music','bgm/Progressive_Pulse.mp3',0,T,2,.107,'data-fade-out="1.5"')
cues={'impact-bass-1':[.09,33.32,51.37],'whoosh-short':[4.49,10.85,24.23,32.88,42.59,57.33,64.37,70.45],'pop':[5,7.58,11.51,18.44,21.67,26.33,34,35,36,39.48,46.03,46.43,46.83,47.23,49.04,49.46,49.89,50.32,50.77,59.56,61.02,65.14,66.26,67.29,68.36],'click':[13.05,16.94,24.76,31.29,57.91],'ping':[17.97,28.17,37.51,47.83,62.4],'chime':[52.06,72.7],'key-press':[43.8+i*.174 for i in range(10)]}
for i,(name,a) in enumerate(sorted([(k,x) for k in cues for x in cues[k]],key=lambda k:k[1])):
 length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','assets/sfx/'+name+'.mp3']))
 sound('fx'+str(i),'sfx/'+name+'.mp3',a,min(length-.015,1.45 if name in ['chime','impact-bass-1'] else .58),4+i%8,.107)
Path('index.html').write_text(Path('film.tpl').read_text().replace('@@AUDIO@@','\n'.join(media)).replace('@@SUB@@','\n'.join(subs)).replace('@@END@@',str(T)))
