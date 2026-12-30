const fs=require('fs')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8'), write=(f,s)=>fs.writeFileSync(f+'.html',s)
const home=read('../home-light/index.html'),g=require('../../src/data/geo-faq.ts'),{topics}=require('../../src/data/topics.ts'),films=require('./films.json')
films[4].steps.splice(2,0,[31,'装柜']);films[18].steps.push([52,'模拟陪练'])
const steps=['分身接待 追问数量 交接简报','欠款排名 查看订单 核对水单','核对称呼 补发附件 确认交期','换算汇率 估算装柜 核对时差','分享链接 替换版本 本地副本','导入单证 核对毛重 装船期限','提取信息 补目的港 确认单价','翻译消息 切换渠道 历史记录','核对规格 阶梯报价 模拟陪练','导入样单 替换字段 导出预览']
Object.values(films).forEach((v,i)=>v.steps.forEach((s,j)=>{if(j)s[1]=steps[i].split(' ')[j-1]}))
const pages=[
['ai','AI 智能办公','凌晨的海外询盘，','早上接着谈。','AI 先问清规格、数量和目的港，交班时整理成简报。涉及印刷费和最终报价，由业务员确认。','#215cd7',[1,7,6,2],[12,14,15],'看夜间接待','从询盘到单证，AI 能帮到哪一步？'],
['customers','客户与跟进','消息分头来，','跟进有出处。','把 WhatsApp、阿里国际站、Facebook 和 LinkedIn 的消息放在一起。接手客户时，原话、译文和附件都能查。','#6543c9',[12,3,1,5],[17,18,7],'看消息汇总','从收到消息到发出邮件'],
['marketing','获客与谈单','客户要打九折，','先问清比较条件。','把买家的异议带进模拟对话。先核实材质、包装和交期，再决定是否用采购量换取更好的价格。','#2458bd',[18,3,12],[13,16,19],'看销售陪练','从第一次联系到价格谈判'],
['quotation','报价与订单','报价资料再零散，','也能合成一张单。','聊天里的数量、语音里的定制要求、附件里的型号，整理到同一张报价单。核对单价，再套用公司的老模板。','#047461',[7,20,4,3],[9,22,6],'看智能报价','算价格、做单据、发报价'],
['delivery','生产与交付','两天的差距，','装船前就发现。','从装柜估算到单证交叉核验，对照工厂排期和信用证最迟装船日，给调整生产或联系客户改证留出时间。','#a24e12',[6,4],[23,15,5],'看单证核验','交货前，把时间和空间算清楚'],
['insights','财务与经营','八万美元逾期款，','先跟进哪一家？','用一句话调出欠款排名，从客户追到订单，再核对银行水单。知道钱差在哪一笔，催款更有依据。','#1656bf',[2,6],[20,21,22],'看经营问数','核对金额，追溯原始凭证'],
['collaboration','协作与定制','画册换了新版，','客户沿用旧链接。','资料库保留原来的分享地址。客户重新打开链接就能查看新版，已下载的本地文件仍保留旧内容。','#5266a2',[5,20,3],[11,5,8],'看资料更新','让团队沿用熟悉的资料和模板']]
const shortcuts=pages.map(([slug,label])=>'<a href="'+slug+'.html">'+label+'</a>').join('')
const header=`<header><nav class="wrap"><a class="logo" href="index.html"><img src="../../public/images/brand/sailcrm-128.png" alt="">SailCRM</a><div class="rail"><a href="index.html">首页</a><details class="navmenu"><summary>产品功能 ﹀</summary><div>${shortcuts}</div></details><a href="videos.html">演示中心</a><a href="faq.html">常见问题</a></div><a class="compare" href="contact.html">预约演示 ↗</a></nav></header>`
const footer=`<footer><div class="wrap"><div class="eyebrow">SailCRM</div><h2>带上你的业务问题，现场试一笔</h2><a class="primary" href="contact.html">预约演示　→</a></div></footer>`
const css=home.match(/<style>([\s\S]*?)<\/style>/)[1]+read('site.css')
const common=read('common.js')
const faq=items=>items.map(({q,a})=>'<details class="question"><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
const shell=(slug,title,body,js='',end=footer)=>write(slug,`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · SailCRM</title><style>${css}</style><body class="sub ${slug}">${header}<main>${body}</main>${end}<script>${common}\n${js}</script></body></html>`)
let h=home.replace(/<header>.*?<\/header>/,header).replace('</style>','<style-placeholder></style>').replace('<style-placeholder>',read('site.css')).replaceAll('https://sailcrm.cn/contact/','contact.html').replace('https://sailcrm.cn/faq/#edition-comparison','faq.html#edition-comparison')
.replace('https://sailcrm.cn\'+d.href+\'','\'+["ai","customers","quotation","delivery","insights","collaboration"][i]+\'.html').replace('查看官网详情 ↗','进入功能页 →')
.replace("player.src='V","player.src='../home-light/V").replace("player.poster=slug","player.poster='../home-light/'+slug").replace('class="shot" src="\'+slug','class="shot" src="../home-light/\'+slug')
.replace(/all\('\.rail a'\).*$/m,'').replace('</script>',common+'</script>')
.replace('<section id="films">','<div class="hub wrap">'+shortcuts+'</div><section id="films">')
.replace('<div class="screening">','<p class="lead">从六部全景演示开始，或进入<a class="link" href="videos.html">演示中心看 10 个功能短片 →</a></p><div class="screening">')
.replace('看制单演示 · 66 秒','看询盘转报价 · 71 秒').replace("$('#quote').onclick=()=>showFilm(3)","$('#quote').onclick=()=>location.href='quotation.html#v007'")
.replace('<div class="grid">','<div class="grid">').replace("b.onclick=()=>openView(names[i]","b.onclick=()=>openView(names[i]")
write('index',h)
const theater=read('player.tpl')
pages.forEach(([slug,label,first,last,copy,color,ids,qs,cta,heading],i)=>{
 const next=pages[(i+1)%pages.length]
 const topic=topics.find(t=>t.slug===slug)
 const faqs=topic?topic.faqs:qs.map(n=>g.allGeoFaqItems[n])
 const [heading2,...cards]=require('./more.json')[i]
 const more='<div class="workflow wrap"><h2>'+heading2+'</h2><div>'+cards.map(([k,text],j)=>'<article><small>0'+(j+1)+'</small><h3>'+k+'</h3><p>'+text+'</p></article>').join('')+'</div></div>'
 const body=`<div style="--accent:${color}"><div class="hero2"><div class="wrap"><div class="pitch"><div class="eyebrow">${label}</div><h1>${first}<br><b>${last}</b></h1><p>${copy}</p><div class="buttons"><button id="go" class="primary">▶　${cta}</button><a class="link" href="#cases">相关演示 ↓</a></div></div><div class="art" id="art"><div class="widget" id="widget"></div><small>互动示例 · 模拟业务数据</small></div></div></div>
 <section id="cases"><div class="wrap"><div class="eyebrow">功能讲解</div><h2>${heading}</h2>${theater}</div></section>
 ${more}<section class="assist"><div class="wrap"><div class="eyebrow">常见问题</div><h2>关于${label}</h2>${faq(faqs)}<div class="between under"><a href="faq.html">全部选型问题 →</a><a class="link" href="${next[0]}.html">下一个模块　${next[1]} →</a></div></div></section></div>`
 shell(slug,label,body,`const moduleId='${slug}', clips=${JSON.stringify(ids.map(n=>films[n]))};`+read('play.js')+read('art.js'))
})
const tiles=Object.entries(films).map(([n,v])=>{const page=pages.find(p=>p[0]===({3:'customers',4:'delivery',20:'quotation'})[n])||pages.find(p=>p[6][0]==n)||pages.find(p=>p[6].includes(+n))
 return `<a class="filmcard" data-default="${page[0]}" data-group="${pages.filter(p=>p[6].includes(+n)).map(p=>p[0]).join(' ')}" href="${page[0]}.html#${v.code.toLowerCase()}"><div><img loading="lazy" src="covers/${v.code}.jpg" alt=""><span>▶　${Math.floor(v.duration/60)}:${String(v.duration%60).padStart(2,'0')}</span></div><small>${v.code}　·　${v.title}</small><b>${v.first}，${v.last}</b></a>`}).join('')
shell('videos','演示中心',`<div class="directory wrap"><div class="eyebrow">有声讲解 · 10 部功能短片</div><h1>从一个业务问题开始</h1><p class="lead">选择短片进入对应的产品页面，按章节查看操作。<a class="link" href="index.html#films">查看六部全景演示 →</a></p><div class="tags"><button aria-pressed="true" data-k="">全部</button>${pages.map(p=>'<button data-k="'+p[0]+'">'+p[1]+'</button>').join('')}</div><div class="library">${tiles}</div></div>`,`document.querySelectorAll('.tags button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tags button').forEach(a=>a.setAttribute('aria-pressed',a===b));document.querySelectorAll('.filmcard').forEach(a=>{a.href=(b.dataset.k||a.dataset.default)+'.html'+a.hash;a.hidden=b.dataset.k&&!a.dataset.group.split(' ').includes(b.dataset.k)})})`)
shell('faq','常见问题',`<div class="directory wrap"><div class="eyebrow">选型指南</div><h1>你想了解什么？</h1><input id="find" type="search" placeholder="搜索问题，例如权限、报价、试用" aria-label="搜索常见问题"><a class="link" href="#edition-comparison">查看版本对比 ↓</a><p id="count"></p>${g.geoFaqCategories.map(c=>'<div class="category"><h2>'+c.title+'</h2>'+faq(c.items)+'</div>').join('')}<h2 id="edition-comparison">基础版与标准版</h2><div class="table"><table><thead><tr><th>业务范围</th><th>基础版 · 39 项</th><th>标准版 · 77 项</th></tr></thead><tbody>${g.editionComparisonRows.map(r=>'<tr><th>'+r.domain+'</th><td>'+r.standardEdition+'</td><td>'+r.proEdition+'</td></tr>').join('')}</tbody></table></div></div>`,`document.querySelector('#find').oninput=e=>{let n=0;document.querySelectorAll('.category').forEach(c=>{let show=false;c.querySelectorAll('details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());if(!d.hidden){show=true;n++}});c.hidden=!show});document.querySelector('#count').textContent=n?'找到 '+n+' 个问题':'没有匹配结果，请换一个关键词'}`)
shell('contact','预约演示',`<div class="hero2"><div class="wrap"><div class="pitch"><div class="eyebrow">预约产品演示</div><h1>选一个场景，<br><b>带着问题来看。</b></h1><p>预览页不收集联系方式。选好内容后，可前往 SailCRM 官网提交预约。</p><a class="primary" href="https://sailcrm.cn/contact/">前往官网预约 ↗</a></div><div class="widget"><h3>你最想先看哪部分？</h3><div class="hub">${shortcuts}</div><a href="videos.html" class="link">先看全部视频 →</a></div></div></div>`,'','')
