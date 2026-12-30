import json,os,re,zipfile
from pathlib import Path
os.chdir(Path(__file__).parent)
with zipfile.ZipFile('SailCRM-Motion-Preview.zip','w') as z:
 assets=set()
 z.write('posters/mark.jpg')
 for snap in Path('compare').glob('*.jpg'):z.write(snap)
 for f in Path().glob('*.html'):
  s=f.read_text()
  assets.update(re.findall(r'\.\./\.\./public/([\w./-]+)',s))
  z.writestr(f.name,s.replace('../../public/','assets/').replace('../home-light/','main/').replace('../../videos/narrated/','clips/'))
 for a in assets:z.write('../../public/'+a,'assets/'+a)
 for f in Path('../home-light').glob('V*mp4'):z.write(f,'main/'+f.name)
 for row in json.load(open('../home-light/films.json')):
  z.write('../home-light/'+row[0]+'.jpg','main/'+row[0]+'.jpg')
 for f in json.load(open('films.json')).values():
  z.write(f['src'],f['src'].replace('../../videos/narrated/','clips/'))
  z.write(f['poster'])
  z.write('covers/'+f['code']+'.jpg')
