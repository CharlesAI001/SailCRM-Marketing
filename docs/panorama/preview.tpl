<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SailCRM · 功能全景设计预览</title>
<style>
*{box-sizing:border-box}body{margin:0;--ink:#101c32;--muted:#59677f;--line:#152d521c;--paper:white;background:var(--paper);color:var(--ink);font:15px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}button,a,input{font:inherit;color:inherit;cursor:pointer}button,a{text-decoration:none;border:0;background:none;padding:0}button,a{transition:background .2s,color .2s,transform .2s}button:hover,a:hover{color:#397aff}button:active{transform:scale(.975)}[hidden]{display:none!important}
header{border-bottom:1px solid var(--line);background:var(--paper);position:sticky;top:0;z-index:9}nav,main{width:min(1190px,92%);margin:auto}nav,.bar,.row,.switch,.brand,footer,.top{display:flex;align-items:center;justify-content:space-between;gap:12px}nav{height:72px}.brand{font-size:23px;letter-spacing:-1px;font-weight:800;gap:7px}.brand img{width:37px}.brand small{font-size:12px;font-weight:500;letter-spacing:1px;border-left:1px solid var(--line);padding-left:16px;margin-left:10px;color:var(--muted)}
.switch{background:#8193b01a;border-radius:12px;padding:4px;gap:2px;font-size:14px}.switch button{border-radius:9px;padding:7px 16px;color:var(--muted);font-weight:550}.switch button[aria-pressed=true]{background:var(--ink);color:var(--paper);box-shadow:0 3px 8px #13255716}.switch button:hover{color:#498bff}
.bar{align-items:flex-end;margin:58px 0 32px}.label{color:#2467ea;letter-spacing:2px;font-size:13px;font-weight:650}h1,h2,h3,p{margin:0}h1{font-size:clamp(30px,3.4vw,50px);letter-spacing:-.045em;line-height:1.25;margin:13px 0}p,footer{color:var(--muted)}#tiers button[aria-pressed=true]{background:var(--paper);color:#3471f6}
#cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:20px}
article{grid-column:span 2;background:linear-gradient(125deg,var(--pale),var(--deep));border-radius:26px;position:relative;overflow:hidden;isolation:isolate;padding:30px 32px 0;color:#101c32;transition:box-shadow .35s}article:hover{box-shadow:0 13px 35px #142c5514}article:nth-child(4n+1),article:nth-child(4n){grid-column:span 3}.more{font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px}.more:after{content:'↗';display:grid;place-items:center;border-radius:50%;background:#ffffff9c;width:29px;height:29px;font-size:17px}.top b{font-size:14px;color:var(--accent);display:flex;align-items:center;gap:8px}.top svg{width:21px;height:21px}h2{font-size:clamp(21px,2vw,30px);margin:14px 0 5px;line-height:1.35;letter-spacing:-.035em}article p{font-size:14px;color:#4d5f78}.scene{height:255px;position:relative;max-width:540px;margin:0 auto;display:grid;place-items:center;font-size:14px;color:#18263e}.glass{background:#ffffffeb;border:1px solid #fff;box-shadow:0 16px 36px #21377115,0 2px 5px #21377109;border-radius:17px;padding:19px;width:min(100%,335px)}.scene small{color:#67758e;font-size:12px}.scene strong{font-size:24px;letter-spacing:-.7px}.scene button{color:var(--accent);font-weight:650;font-size:13px}.scene img{object-fit:cover}.cup{position:absolute;height:116%;bottom:-10%;left:-9%;mix-blend-mode:multiply;transform:rotate(-12deg);mask-image:radial-gradient(ellipse,#000 40%,transparent 70%)}.sheet{position:absolute;right:3%;top:27%;width:62%;transform:rotate(-3deg)}.bubble{position:absolute;top:9%;right:8%;border-radius:20px 20px 2px 20px;background:#2266eb;color:white;padding:10px 19px;box-shadow:0 7px 25px #306ad52e;font-size:13px}.rule{border-top:1px solid #dce4ee;margin:12px 0}.status{color:#147b61;background:#dff8ef;border-radius:6px;padding:3px 8px;font-size:12px}.person{width:46px;height:46px;border-radius:50%;margin-right:12px}.left{display:flex;align-items:center}.inbox{width:78%;max-width:300px;transform:rotate(3deg)}.msg{border-radius:12px;background:#f4f6fc;padding:9px;margin-top:10px;font-size:13px}.channel{position:absolute;font:bold 17px/45px Arial;text-align:center;width:45px;background:white;box-shadow:0 9px 22px #28345a20;color:white;border:4px solid white;border-radius:16px;line-height:37px}.wh{left:1%;top:23%;background:#13bb71;transform:rotate(-11deg)}.in{right:1%;bottom:25%;background:#1468ca;transform:rotate(11deg)}.mail{left:6%;bottom:13%;color:#7648e1;transform:rotate(9deg)}
input{accent-color:var(--accent);width:100%;margin:20px 0}.route{position:relative;display:flex;justify-content:space-between;margin:28px 0 20px}.route:before,.route i{position:absolute;content:'';height:3px;left:6%;right:6%;top:9px;background:#e2e7ec}.route i{right:auto;background:var(--accent);transition:width .5s}.route span{position:relative;font-size:13px}.route span:before{content:'';display:block;width:14px;height:14px;background:#cdd5dd;border:3px solid white;border-radius:50%;margin:0 auto 6px}.route .done:before{background:var(--accent);box-shadow:0 0 0 1px var(--accent)}.plot{width:100%;height:94px;display:block}.wide{width:min(100%,425px)}footer{margin:28px 0 60px;font-size:14px}footer a,dialog a{color:#3476ef}
dialog{color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:20px;width:min(92vw,530px);padding:27px;max-height:85dvh}dialog::backdrop{background:#07173273;backdrop-filter:blur(5px)}dialog button{font-size:25px}ul{padding:0;list-style:none}li{border-bottom:1px solid var(--line);padding:11px 0;display:flex;align-items:center;gap:10px}li small{white-space:nowrap;color:var(--muted);margin-left:auto}
.play .glass,.play .bubble,.play .channel{animation:arrive .65s cubic-bezier(.2,.8,.24,1) both}.play .sheet{animation-delay:.35s}.play .channel{animation-delay:.15s}.play .mail{animation-delay:.33s}.play .in{animation-delay:.47s}.play .plot path{animation:draw 1.35s ease both}.play .sheet strong{animation:arrive .6s .72s both;display:block}.play .cup{animation:float 4s ease-in-out both}.play .msg{animation:arrive .55s .7s both}
@keyframes arrive{from{opacity:0;translate:0 16px;scale:.96}}@keyframes float{50%{translate:0 -11px}}@keyframes draw{from{stroke-dashoffset:1}}
body.b{--paper:#090e19;--ink:#eef5ff;--muted:#a3b3cc;--line:#adccff2e}.b .label{color:#80aeff}.b #tiers button[aria-pressed=true]{background:#304675;color:white}.b #stage{display:grid;grid-template-columns:26% 1fr;border:1px solid var(--line);border-radius:25px;overflow:hidden}.b #menu{padding:20px 14px;display:grid;gap:6px;background:#101827}.b #menu button{display:flex;align-items:center;gap:18px;text-align:left;padding:15px;border-radius:13px;color:#a6b5cf}.b #menu button[aria-pressed=true]{color:white;background:#243652;box-shadow:inset 3px 0 #80aeff}.b #menu svg{width:22px}.b article{color:white;background:radial-gradient(ellipse at 50% 95%,color-mix(in srgb,var(--accent) 52%,#0c1120),transparent 72%),#0d1422;padding:38px 7%;border-radius:0}.b article:before{content:'';inset:0;position:absolute;z-index:-1;background:radial-gradient(#ffffff20 1px,transparent 1px) 0 0/19px 19px;mask-image:linear-gradient(transparent,#000)}.b article p{color:#becbe1}.b .top b{color:var(--deep)}.b .more:after{background:#ffffff20}.b .cup{mix-blend-mode:normal;clip-path:inset(13.5% 38.2% 10.3% 38.2% round 48% 48% 45% 45% / 4%);mask-image:none;bottom:-5%}.b .scene{margin-top:35px;scale:1.13}
.c{background:linear-gradient(150deg,#f1f8ff,white 65%);min-height:100vh}.c #menu{display:flex;justify-content:space-between;border-bottom:1px solid var(--line);margin:0 0 20px}.c #menu button{display:flex;align-items:center;gap:9px;padding:16px 5px;border-bottom:3px solid transparent;font-weight:600;color:var(--muted)}.c #menu svg{width:21px}.c #menu button[aria-pressed=true]{color:var(--accent);border-color:currentColor}.c article{display:grid;grid-template-columns:44% 54%;align-items:center;gap:2%;padding:56px 5%;background:linear-gradient(115deg,white 24%,var(--pale) 55%,var(--deep));border:1px solid #e1eaf7}.c article:before{content:'';position:absolute;inset:-20% -10% -30% 46%;background:repeating-radial-gradient(ellipse at center,transparent 0 38px,#ffffff8a 39px 40px);transform:rotate(-30deg);z-index:-1}.c .scene{width:100%}.c .more{position:absolute;bottom:18%;left:5%;color:var(--accent)}.c .copy{padding-bottom:58px}.c h2,.b h2{font-size:clamp(26px,2.6vw,39px)}.c .copy p,.b .copy p{font-size:16px}
#menu{display:none}body:not(.a) #cards{display:block}#steps{display:flex;align-items:center;justify-content:end;gap:20px;margin-top:18px;font-size:14px}#steps button{border:1px solid var(--line);padding:8px 15px;border-radius:20px}
@media(max-width:980px){.bar{align-items:start;flex-direction:column;margin:32px 0 20px}.bar p{font-size:14px}article{padding:22px 19px 0}.b #stage,.c article{display:block}.b #menu,.c #menu{display:grid;grid-template-columns:repeat(3,1fr);padding:8px;margin:0}.b #menu button,.c #menu button{justify-content:center;font-size:14px;padding:10px 0;gap:4px}.c article{padding:25px}.c .copy{padding:0}.c .more{position:static}.c article:before{inset:30% -30% -30%}.b .scene{scale:1;margin:10px auto 0}.brand small{display:none}.sheet{right:0;width:69%}.cup{left:-20%}.scene .glass{padding:15px}.scene strong{font-size:21px}}
@media(max-width:760px){#cards{display:block}article{margin-bottom:15px;border-radius:19px}.b article{padding:22px 16px 0;margin:0}.c article{padding:21px 16px 0}.switch button{font-size:12px;padding:8px}.brand{font-size:17px;gap:3px}.brand img{width:27px}nav{height:59px;gap:3px}nav .switch button{padding:7px 6px}.switch{gap:0}.bar{gap:18px}h1{font-size:clamp(22px,6.35vw,34px);margin:9px 0}.label{font-size:11px}.bar p{font-size:13px}#tiers{width:100%}#tiers button{flex:1;white-space:nowrap}.scene{height:222px}.cup{height:105%;left:-14%}.sheet{width:67%}.bubble{font-size:12px;right:1%;padding:8px 12px}.scene strong{font-size:19px}.scene small,.scene button{font-size:11px}.scene{font-size:12px}.row{gap:4px}.b #menu svg,.c #menu svg{display:none}.scene .sheet{padding:12px}.c h2,.b h2{font-size:22px}.c .copy p,.b .copy p{font-size:14px}footer{align-items:start;flex-direction:column;font-size:12px}.inbox{width:83%}.msg{font-size:12px}.wh{left:-2%}.in{right:-2%}.mail{left:0}.plot{height:78px}}
@media(max-width:380px){nav .switch button{font-size:11px;padding:7px 4px}.brand{font-size:15px}.cup{left:-22%}.sheet{width:71%}.scene strong{font-size:17px}.msg{font-size:11px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

.flow{display:flex;align-items:center;gap:9px;margin:23px 0 8px;color:var(--accent);font-size:14px;font-weight:600}
.flow span{white-space:nowrap}
.flow i{height:1px;flex:1;max-width:40px;background:currentColor;position:relative}
.flow i:after{content:"";position:absolute;right:0;top:-2px;width:5px;height:5px;border:solid currentColor;border-width:1px 1px 0 0;transform:rotate(45deg)}
.play .flow>*{animation:arrive .5s both;animation-delay:calc(var(--n)*.17s)}
.play .plot rect{transform-origin:bottom;transform-box:fill-box;animation:lift .75s both}
.play .plot rect:nth-child(2){animation-delay:.18s}.play .plot rect:nth-child(3){animation-delay:.35s}.play .plot rect:nth-child(4){animation-delay:.52s}
@keyframes lift{from{transform:scaleY(.01)}}
.play .sheet .row:last-child{animation:arrive .55s .65s both}
.play .bubble{animation:arrive .42s both}
.play .sheet{animation-delay:.48s}
@media(max-width:980px){.flow{margin:16px 0 0;font-size:12px;gap:7px}.b .cup{bottom:-4%}}
@media(max-width:760px){.b .scene{height:228px}.b .cup{height:96%;bottom:0;left:-15%}.c .scene{height:214px}}
@media(max-width:380px){.b .cup{left:-21%}.flow{font-size:11px}}
</style>
<body class="a"><header><nav><div class="brand"><img src="ASSET:brand/sailcrm-128.png" alt="">SailCRM<small>功能全景预览</small></div><div class="switch" id="modes"><button>A 简约</button><button>B 科技</button><button>C 流程</button></div></nav></header>
<main><div class="bar"><div><div class="label">产品全景　/　六大业务场景</div><h1>从第一条询盘，到最后一笔回款</h1><p>基础版覆盖 39 项日常业务，标准版再增加 38 项。下方展示代表场景。</p></div><div class="switch" id="tiers"><button>全部场景</button><button>基础版</button><button>标准版新增</button></div></div>
<div id="stage"><div id="menu"></div><div id="cards"></div></div>
<div id="steps"><button id="prev">← 上一场景</button><span id="num"></span><button id="next">下一场景 →</button></div>
<footer><span>演示数据仅作示例。点击「功能清单」查看当前筛选下的功能分组。</span><a href="https://sailcrm.cn/faq/#edition-comparison">查看基础版与标准版对照表 ↗</a></footer></main>
<dialog aria-labelledby="title"><div class="row"><h3 id="title"></h3><button id="close" aria-label="关闭">×</button></div><ul></ul><a id="detail">查看产品详情 ↗</a></dialog>
<script>
const data=__DATA__, $=s=>document.querySelector(s)
const names=['AI 智能办公','客户跟进','成本报价','生产交付','财务分析','权限管理']
const colors=['#215fd4 #f3f9ff #cde6fc','#7543cc #f8f5ff #e6dafe','#037957 #f2fcf8 #cceee6','#ad5216 #fff9f2 #ffe3c5','#245ccd #f2f6ff #ccdfff','#425070 #f6f8fb #dce2ee']
const paths=['M10 2Q10 12 1 13Q10 14 10 23Q11 14 20 13Q11 12 10 2M19 2V8M16 5H22','M3 20V18Q3 13 10 13T17 18V20M14 7A4 4 0 1 1 6 7A4 4 0 1 1 14 7M18 4Q23 7 18 10M19 14Q22 15 22 20','M5 2H19V22L15 19L12 22L9 19L5 22ZM9 7H15M9 12H15','M2 6H14V17H8M4 17H2V6M14 10H19L22 14V17H20M14 17H16M8 17A2 2 0 1 1 4 17A2 2 0 1 1 8 17M20 17A2 2 0 1 1 16 17A2 2 0 1 1 20 17','M3 3V21H22M7 16L11 10L15 13L21 5M16 5H21V10','M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9']
const icons=paths.map(d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>')
const titles=['把零散询盘，整理成报价单','客户聊过什么，一处查清','想留多少毛利，反推报价','每笔订单，跟到出货','这笔订单，赚了多少？','同一张订单，按岗位显示']
const coreTitles=['老报价表，转成英文 PI','客户聊过什么，一处查清','想留多少毛利，反推报价','出货进度，随时掌握','今年的目标，完成了多少？','按岗位设置可见范围']
const proTitles=[titles[0],'开发信，通过独立通道发送','多家工厂，先比价再报价','验货合格，再放行',titles[4],'群里谈订单，底价自动隐藏']
const desc=['从聊天中提取型号和数量，核对后再保存。','邮件和 WhatsApp 记录，交接时随时调取。','拖动毛利率，试算这批保温杯的美元单价。','点击推进，查看采购、跟单和出货进度。','从销售收入中扣除成本和费用，看清净利润。','切换查看身份，试试采购底价如何保护。']
let mode=Math.max(0,['#a','#b','#c'].indexOf(location.hash)),tier=0,current=0
const button=(id,t)=>'<button id="'+id+'">'+t+'</button>'
function scene(i){
const pro=tier===2,core=tier===1
return [
`<img class="cup" src="ASSET:product/tumbler.jpg" alt="保温杯"><div class="glass sheet"><div class="row"><b>${core?'PI':'QUOTATION'}</b><small>#026</small></div><div class="rule"></div><div class="row">BT-01 · 500 mL <small>2,000 pcs</small></div><div class="row"><strong>$9,600.00</strong><span class="status">待核对</span></div></div><div class="bubble">${core?'▤　报价表.xlsx':'2,000 pcs, 500 mL. Price?'}</div>`,
`<div class="glass inbox"><div class="left"><img class="person" src="ASSET:product/avatar-buyer.jpg" alt=""><div><b>Mark Wilson</b><br><small>Atlas Imports · 采购经理</small></div></div><div class="msg">${pro?'独立发信通道 · 产品推荐信':'Can you send a sample?'}</div><div class="row" style="margin-top:10px"><small>${pro?'主邮箱 · 未使用':'WhatsApp　09:12'}</small>${button('chat',pro?'预览邮件':'查看邮件')}</div></div><span class="channel wh">${pro?'@':'☎'}</span><span class="channel in">${pro?'✉':'@'}</span><span class="channel mail">✉</span>`,
`<div class="glass"><div class="row"><b>${pro?'工厂 A　$3.60':'目标毛利率'}</b><b id="margin">25%</b></div><input type="range" min="10" max="45" value="25" aria-label="目标毛利率"><div class="row"><small>${pro?'工厂 B　$3.85':'单位成本 $3.60'}</small>报价 <strong id="price">$4.80</strong></div></div>`,
`<div class="glass wide"><div class="row"><b>订单 #SO-026</b><span class="status" id="state">采购完成</span></div><div class="route"><i style="width:0"></i>${(core?['采购','跟单','制单','出货']:['采购','生产','验货','出货']).map((s,j)=>'<span class="'+(j?'':'done')+'">'+s+'</span>').join('')}</div><div class="row"><small>BT-01　× 2,000</small>${button('advance','推进一步 →')}</div></div>`,
`<div class="glass wide"><div class="row"><b>${core?'年度销售进度':'订单净利润'}</b><strong>${core?'80%':'$1,800'}</strong></div><svg class="plot" viewBox="0 0 320 85" preserveAspectRatio="none"><defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#4486ff" stop-opacity=".35"/><stop offset="1" stop-color="#4486ff" stop-opacity="0"/></linearGradient></defs>${core?'<rect y="32" width="320" height="20" rx="8" fill="#eef3fc"/><rect y="32" width="256" height="20" rx="8" fill="#367ffa"/>':'<g fill="#307ae7"><rect x="20" y="5" width="50" height="75" rx="4"/><rect x="98" y="5" width="50" height="56" rx="4" fill="#98b7ec"/><rect x="176" y="61" width="50" height="5" rx="2" fill="#e69852"/><rect x="254" y="66" width="50" height="14" rx="4" fill="#1ca788"/></g><path d="M70 5H98M148 61H176M226 66H254" stroke="#8294b8" pathLength="1" stroke-dasharray="1"/>'}</svg><div class="row"><small>${core?'已完成 $80,000':'收入 9,600'}</small><small>${core?'目标 $100,000':'成本 7,200　费用 600　净利 1,800'}</small></div></div>`,
`<div class="glass"><div class="row"><b id="role">销售视角</b>${button('toggle','切换到管理者 ⇄')}</div><div class="rule"></div><div class="row">客户报价 <b>$4.80</b></div><div class="row" style="margin-top:14px">采购底价 <strong id="cost">••••••</strong></div></div>`
][i]}
const dialog=$('dialog')
function openList(i){
$('#title').textContent=names[i]+' · 功能清单'
$('ul').innerHTML=data[i].chips.filter(c=>!tier||c.tier===['','core','pro'][tier]).map(c=>'<li>'+c.name+'<small>'+(c.tier==='core'?'基础版':'标准版新增')+'</small></li>').join('')
$('#detail').href='https://sailcrm.cn'+data[i].href
dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('play',isIntersecting)),{threshold:.25})
function mark(group,value,fn){$(group).querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===value);b.onclick=()=>{fn(i);render()}})}
function flow(i){
if(mode!==2)return ''
const sequences=['收到询盘 提取字段 核对报价','接收消息 归入档案 同事接手','确定成本 设置毛利 美元报价','采购跟单 检查进度 安排出货','销售收入 扣除支出 核算净利','选择岗位 配置权限 隐藏底价']
if(tier===1){sequences[0]='导入报价 匹配字段 生成PI';sequences[4]='设定目标 汇总销售 查看进度'}
if(tier===2){sequences[1]='选定客户 预览邮件 独立发信';sequences[2]='多厂比价 选定工厂 核对报价';sequences[3]='车间排产 验货合格 放行出货';sequences[5]='进入群聊 识别岗位 隐藏底价'}
return '<div class="flow">'+sequences[i].split(' ').map((x,j)=>(j?'<i style="--n:'+(j*2-1)+'"></i>':'')+'<span style="--n:'+j*2+'">'+x+'</span>').join('')+'</div>'
}
function render(){
observer.disconnect()
document.body.className='abc'[mode]
mark('#modes',mode,i=>{mode=i;location.hash='abc'[i];window.scrollTo(0,0)})
mark('#tiers',tier,i=>tier=i)
$('#steps').hidden=!mode
$('#num').textContent='0'+(current+1)+' / 06'
const vars=i=>{const [accent,pale,deep]=colors[i].split(' ');return '--accent:'+accent+';--pale:'+pale+';--deep:'+deep}
if(!$('#menu').children.length)$('#menu').innerHTML=names.map((n,i)=>'<button style="'+vars(i)+'">'+icons[i]+n+'</button>').join('')
mark('#menu',current,i=>current=i)
let texts=desc.slice()
if(tier===1){texts[0]='沿用现有报价表，核对数量与金额。';texts[4]='把年度目标与已完成的销售额放在一起看。'}
if(tier===2){texts[1]='客户开发和日常往来，分开邮箱处理。';texts[2]='选用工厂 A 的低价，拖动毛利率试算报价。';texts[3]='跟踪车间排产与验货，合格后再出货。'}
$('#cards').innerHTML=names.map((n,i)=>mode&&current!==i?'':`<article style="${vars(i)}"><div class="copy"><div class="top"><b>${icons[i]}${n}</b><button class="more" data-i="${i}">功能清单</button></div><h2>${[titles,coreTitles,proTitles][tier][i]}</h2><p>${texts[i]}</p>${flow(i)}</div><div class="scene">${scene(i)}</div></article>`).join('')
document.querySelectorAll('article').forEach(a=>{observer.observe(a);a.onpointerenter=e=>{if(e.pointerType==='mouse'&&!a.getAnimations({subtree:true}).some(anim=>anim.playState==='running')){a.classList.remove('play');void a.offsetWidth;a.classList.add('play')}};a.querySelector('.more').onclick=e=>openList(+e.currentTarget.dataset.i)})
if($('input'))$('input').oninput=e=>{$('#margin').textContent=e.target.value+'%';$('#price').textContent='$'+(3.6/(1-e.target.value/100)).toFixed(2)}
let boss=false,step=0,mail=false
if($('#toggle'))$('#toggle').onclick=()=>{boss=!boss;$('#cost').textContent=boss?'$3.60':'••••••';$('#role').textContent=boss?'管理者视角':'销售视角';$('#toggle').textContent=boss?'切换到销售 ⇄':'切换到管理者 ⇄'}
if($('#advance'))$('#advance').onclick=()=>{step=(step+1)%4;document.querySelectorAll('.route span').forEach((el,j)=>{el.classList.toggle('done',j<=step);if(j===step)$('#state').textContent=j===2&&tier!==1?'验货合格':el.textContent+'完成'});$('.route i').style.width=step*88/3+'%';$('#advance').textContent=step===3?'重新演示 ↻':'推进一步 →'}
if($('#chat')){const msg=$('.msg').textContent,txt=$('#chat').textContent,stamp=$('.inbox .row small'),time=stamp.textContent;$('#chat').onclick=()=>{mail=!mail;$('.msg').textContent=mail?(tier===2?'New arrivals · BT-01':'Please quote 2,000 pcs.'):msg;stamp.textContent=mail?'Email　09:05':time;$('#chat').textContent=mail?'返回':txt}}
}
$('#prev').onclick=()=>{current=(current+5)%6;render()}
$('#next').onclick=()=>{current=(current+1)%6;render()}
onhashchange=()=>{const i=['#a','#b','#c'].indexOf(location.hash);if(i!==mode){mode=Math.max(0,i);render()}}
render()
</script></body></html>
