from pathlib import Path
import json,re,zipfile
page=Path('index.html').read_text()
with zipfile.ZipFile('SailCRM-Home-Light.zip','w',allowZip64=True) as z:
 z.writestr('index.html',page.replace('../../public/','assets/'))
 for asset in set(re.findall(r'\.\./\.\./public/([\w./-]+)',page)): z.write('../../public/'+asset,'assets/'+asset)
 for i,row in enumerate(json.load(open('films.json')),1):
  for file in [f'V{i}-{row[0]}-light.mp4',row[0]+'.jpg',f'cover{i}.jpg']:z.write(file)
