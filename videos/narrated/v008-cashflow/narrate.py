import json,re,subprocess,os,concurrent.futures
from pathlib import Path
manifest=Path('assets/vo/vo-manifest.json')
old=json.loads(manifest.read_text()) if manifest.exists() else []
def synth(pair):
 i,line=pair
 p=Path('assets/vo/line%d.mp3'%i)
 if (i>=len(old) or old[i].get('speaker')!='zh-CN-YunxiNeural' or old[i]['text']!=line
     or not p.exists() or p.stat().st_size<3000):
  subprocess.run(['edge-tts',*(['--proxy',os.environ['HTTPS_PROXY']] if os.getenv('HTTPS_PROXY') else []),'--voice','zh-CN-YunxiNeural','--text',line.replace('SailCRM','Sail C R M'),'--write-media',str(p),'--write-subtitles',str(p.with_suffix('.srt'))],check=True)
 d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(p)]))
 return dict(text=line,duration=round(d,3),file=str(p),speaker='zh-CN-YunxiNeural')
lines=Path('script.txt').read_text().splitlines()
assert len(lines)==12
first=synth((0,lines[0]))
with concurrent.futures.ThreadPoolExecutor(3) as pool:
 items=[first]+list(pool.map(synth,list(enumerate(lines))[1:]))
Path('assets/vo/vo-manifest.json').write_text(json.dumps(items,ensure_ascii=False,indent=2))
