from pathlib import Path
import re,os
os.chdir(Path(__file__).parent)
site=Path('../../dist/index.html').read_text()
a=Path('index.html').read_text()
def section(id):
 return re.search('<section [^>]*id="'+id+'".*?</section>',site,re.S)[0]
before=section('case-theater').replace('眼见为实 · 五部 1 分钟实机演示短片','客户场景 · 视频演示').replace('外贸老板最头疼的五个管理难题，','五个外贸难题，').replace('直接看系统怎么解决。','看系统怎么解决。').replace('实机录屏 · 双音轨可切换','有声演示')
before=re.sub('<div class="cth-moments".*','</div></div></div></div></section>',before,flags=re.S)
before=re.sub('<video.*?</video>','<video controls playsinline preload="none" poster="../../public/images/clean/clean-buyer-edm.jpg" src="../../public/media/sailcrm-buyer-edm-vo.mp4"></video>',before,flags=re.S)
before=re.sub('<div class="cth-screen-overlay".*','</div></div></div></div></div></section>',before,flags=re.S).replace('src="/images/','src="../../public/images/')
after=section('selection-faq').replace('SailCRM 选型权威答疑 · 客观边界与架构实证','选型答疑').replace('老板拍板前最关心的四个核心问题','开始试用前，你可能想了解').replace('查看完整选型 24 问与架构对比表','查看全部问答').replace('href="/faq/','href="https://sailcrm.cn/faq/')
css=''.join(Path('../../dist'+u).read_text() for u in re.findall('<link rel="stylesheet" href="([^"]+)"',site))+''.join(re.findall('<style>(.*?)</style>',site,re.S))
css=css.replace('url(/','url(../../public/').replace('url("/','url("../../public/')
inner=a[a.index('<style>'):a.index('<script>')]
inner=re.sub('<header>.*?</header>','<div hidden id="modes"></div>',inner,flags=re.S)
inner=inner.replace('body{',':host{').replace('产品全景　/　六大业务场景','功能与版本').replace('从第一条询盘，到最后一笔回款','你的团队需要哪些功能？').replace('基础版覆盖 39 项日常业务，标准版再增加 38 项。下方展示代表场景。','基础版含 39 项功能。需要多厂比价、车间排产和订单利润核算，可选标准版（共 77 项）。').replace('演示数据仅作示例。点击「功能清单」查看当前筛选下的功能分组。','以上为部分功能，演示使用示例数据。').replace('查看基础版与标准版对照表','对比两个版本')
inner=inner.replace('<body class="a">','').replace('<main>','<main class="a">').replace('<h1>','<h2 class="lead">').replace('</h1>','</h2>')
inner+='''
<style>
:host{display:block;font:inherit;color:#091426}
main{width:100%;padding:64px 0 48px}
.bar{margin:0 0 28px;flex-wrap:wrap;gap:20px}.lead{font-size:clamp(26px,3vw,45px);margin:10px 0}.label{color:#2563eb}.bar p{font-size:15px;max-width:660px}
#cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
#cards article{grid-column:span 1;border-radius:18px;padding:22px 26px 0;background:linear-gradient(120deg,#f6f9fc,color-mix(in srgb,var(--deep) 50%,white));border:1px solid #162f540a}
article h2{font-size:23px;margin:8px 0 4px}.scene{height:220px;max-width:460px}
#cards article:nth-child(n+3){background:white;border:1px solid #dfe6ef;padding:18px 24px}
article:nth-child(n+3) h2{font-size:18px;margin:4px 0}article:nth-child(n+3) p{display:none}
article:nth-child(n+3) .scene{display:none}article.open:nth-child(n+3) .scene{display:grid}
article.open:nth-child(n+3) p{display:block}.mini{font-weight:600;font-size:13px;color:#2563eb;margin-top:6px}
.top b{color:#365276}.more:after{background:#eef3fa}footer{margin:20px 0 0}
@media(max-width:760px){main{padding:36px 0}.bar p{font-size:14px}#cards{display:grid;grid-template-columns:100%;gap:12px}#cards article,#cards article:nth-child(n+3){padding:16px}#cards article:nth-child(-n+2){padding-bottom:0}article h2{font-size:20px}.scene{height:212px}}
</style>'''
js=a.split('<script>')[1].split('</script>')[0].replace('document.querySelector','root.querySelector').replace("document.body.className='abc'[mode]","").replace('let mode=Math.max(0,','let mode=0;void Math.max(0,').replace('),tier=0,current=0',');let tier=0,current=0')
js=js.split('onhashchange=')[0]+'''
render()
'''
js=js.replace('<div class="scene">${scene(i)}</div>',"""${i>1?'<button class="mini" aria-expanded="false">展开演示 ＋</button>':''}<div class="scene">${scene(i)}</div>""").replace('observer.observe(a);','''observer.observe(a);const m=a.querySelector('.mini');if(m)m.onclick=()=>{let show=a.classList.toggle('open');m.textContent=show?'收起演示 −':'展开演示 ＋';m.setAttribute('aria-expanded',show)};''')
js=js.replace('查看邮件','查看邮件').replace('功能清单</button>','查看功能</button>')
Path('home.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SailCRM · 首页中段衔接预览</title><style>'''+css+'''
.cth-screen video{pointer-events:auto!important;opacity:1!important;position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.cth-screen:after,.cth-screen:before{pointer-events:none!important}
#case-theater .cth-console-inner{justify-content:center}#case-theater .vs-head{margin-bottom:24px}
#selection-faq{background:#f7f9fc}
</style><body>'''+before+'''<section id="panorama" class="container"></section>'''+after+'''<template id="sample">'''+inner+'''</template><script>
const root=document.querySelector('#panorama').attachShadow({mode:'open'})
root.append(document.querySelector('#sample').content.cloneNode(true))
const video=document.querySelector('video')
document.querySelectorAll('[data-th-item]').forEach(btn=>btn.onclick=()=>{
document.querySelectorAll('[data-th-item]').forEach(b=>{b.classList.toggle('is-active',b===btn);b.setAttribute('aria-selected',b===btn)})
video.poster='../../public'+btn.dataset.poster
video.src='../../public'+btn.dataset.vo
document.querySelector('[data-th-badge]').textContent=btn.dataset.badge
video.play().catch(()=>{})
})
'''+js+'</script></body></html>')
