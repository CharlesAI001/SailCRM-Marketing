from pathlib import Path
import os,re
os.chdir(Path(__file__).parent)
data=Path('../panorama/index.html').read_text().split('const data=')[1].split(', $=')[0]
import json
assert len(json.loads(data))==6
Path('index.html').write_text(Path('page.tpl').read_text().replace('DOMAINS',data))
