from pathlib import Path
import re,subprocess
cmd=['ffmpeg','-v','error','-y','-itsscale','0.833333333333333','-i','renders/SailCRM-V001-narrated.mp4']
filters=[];tracks=''
for i,tag in enumerate(re.findall('<audio [^>]+>',Path('index.html').read_text()),1):
 a=dict(re.findall(r'([\w-]+)="([^"]+)"',tag))
 cmd+=['-i',a['src']]
 delay=round(float(a['data-start'])*1000/1.2)
 d=float(a['data-duration'])
 effect='atempo=1.2,volume=3dB,' if a['id'].startswith('vo') else ''
 if a['id']=='music':effect='afade=t=out:st=70.9:d=1.6,'
 filters.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=duration={d},asetpts=PTS-STARTPTS,{effect}volume={a['data-volume']},adelay={delay}:all=1[a{i}]")
 tracks+=f'[a{i}]'
filters.append(tracks+f'amix=inputs={i}:normalize=0,volume=5.3dB,alimiter=limit=0.81:level=false:latency=1,atrim=duration=72.5[out]')
subprocess.run(cmd+['-filter_complex',';'.join(filters),'-map','0:v','-map','[out]','-c:v','copy','-c:a','aac','-b:a','224k','-movflags','+faststart','-metadata','title=SailAI V001 · 中文讲解 1.2倍速','renders/SailCRM-V001-1.2x.mp4'],check=True)
def scale(m):
 h,minute,s,ms=map(int,m.groups())
 t=round((((h*60+minute)*60+s)*1000+ms)/1.2)
 return f'00:{t//60000:02}:{t//1000%60:02},{t%1000:03}'
Path('renders/V001-zh-1.2x.srt').write_text(re.sub(r'(\d+):(\d+):(\d+),(\d+)',scale,Path('renders/V001-zh.srt').read_text()))
