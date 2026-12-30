from pathlib import Path
import json,os,re
os.chdir(Path(__file__).parent)
s=Path('../core-preview/index.html').read_text()
films=json.load(open('films.json'))
for row,sec in zip(films,[70.6,65,71.8,65.7,75.1,71.67]):row.append(sec)
s=s.replace('首页三个区域试样','外贸管理与 AI 智能办公').replace('</style>',Path('theater.css').read_text()+'</style>')
s=s.replace('首页首屏','首页').replace('<a href="#ai">AI 报价','<a href="#films">视频演示</a><a href="#ai">AI 报价').replace('功能全景</a>','功能全景</a><a href="#faq">常见问题</a>').replace('<button class="compare">对照原版 ⇄</button>','<a href="https://sailcrm.cn/contact/" class="compare">预约演示 ↗</a>')
s=s.replace('<section id="ai">',Path('theater.tpl').read_text()+'<section id="ai">').replace('看完整讲解 · 71 秒','看制单演示 · 66 秒')
s=s.replace('active=2','active=4')
s=re.sub(r"^.*(?:\$\('\.compare'\)|function film\(|\$\('#film'\).onclick|\$\('#quote'\).onclick).*$","",s,flags=re.M)
site=Path('../../dist/index.html').read_text()
faq='<section id="faq"><div class="wrap"><div class="eyebrow">常见问题</div><h2>开始试用前，你可能想了解</h2>'
for q,a in re.findall(r'<details class="of-geo-item".*?<strong[^>]*>(.*?)</strong>.*?<p[^>]*>(.*?)</p>',site,re.S):
 faq+='<details><summary>'+q+'</summary><p>'+a+'</p></details>'
assert faq.count('<details>')==4
faq+='</div></section><footer><div class="wrap"><div class="eyebrow">SailCRM</div><h2>带上你的报价单，现场试一笔</h2><a class="primary" href="https://sailcrm.cn/contact/">预约演示　→</a></div></footer>'
s=s.replace('<dialog aria',faq+'<dialog aria').replace('</script>',Path('theater.js').read_text().replace('FILMS_DATA',json.dumps(films,ensure_ascii=False))+'</script>')
s=s.replace("function openView(title,content,wide=true){","function openView(title,content,wide=true){player.pause();")
Path('index.html').write_text(s)
