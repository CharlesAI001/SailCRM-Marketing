<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>V002 · 八万美元，先催哪一笔？</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}@font-face{font-family:M;src:url(assets/fonts/Montserrat-ExtraBold.ttf)}
*{box-sizing:border-box}body{margin:0;background:#06142a;color:white;font:600 36px N}main,section,video,.veil{width:1920px;height:1080px;position:absolute;inset:0;overflow:hidden}video{object-fit:cover}section{padding:65px 110px;background:radial-gradient(ellipse at 77% 35%,#144270,#06142a 72%);opacity:0}
#open{opacity:1;background:none}.veil{background:linear-gradient(90deg,#031328f5,#031328ad 49%,#03132836)}
.brand,.line,.top,.flex{display:flex;align-items:center;gap:20px}.brand{font:45px M;gap:10px}.brand img{width:60px}.top,.line{justify-content:space-between}.top{font:600 28px N;letter-spacing:1px}.brand{letter-spacing:-1px}
h1,h2,h3,p{margin:0}h1{font:900 100px/1.34 N;letter-spacing:-3px}h2{font:870 65px/1.3 N;margin:45px 0}h3{font:790 44px N}em{font-style:normal;color:#5cf0d1}b,.num{font-family:M,N}small{font:540 29px N;opacity:.78}
.hero{position:relative}.hero .num{font-size:156px;letter-spacing:-6px;color:#ffca79;line-height:1.18;margin:14px 0 32px}.hero p{margin-top:147px}
.paper{background:#fff;color:#112549;border-radius:32px;padding:46px;box-shadow:0 24px 65px #082e681f}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:46px}
.line{background-color:rgba(221,248,240,0);border-bottom:2px solid #e1e8f1;padding:28px 0}.line:last-child{border:none}.line b{font-size:40px}
.pill{display:inline-block;background:#dbf6ee;color:#087761;border-radius:20px;padding:12px 23px;font:700 29px N}
.light{background:radial-gradient(ellipse at 82% 0,#d9e9ff,#f4f8fd 71%);color:#102346}.light em,.blue{color:#175fda}
#ask{text-align:center}#ask h1{margin-top:143px;font-size:90px}
#prompt{width:1450px;height:219px;margin:70px auto 46px;text-align:left;display:flex;align-items:center;justify-content:space-between;border:3px solid #90bdf8;font-size:43px;line-height:1.5}
#mic{height:115px;width:115px;background:#1965ec;border-radius:50%;display:grid;place-items:center}
#wave{display:flex;gap:9px;align-items:center;justify-content:center;height:100px}#wave i{width:9px;border-radius:10px;background:#246dec}
#chart .grid{grid-template-columns:1080px 1fr}.bars{height:599px;padding:42px 52px}
.bar{display:grid;grid-template-columns:198px 1fr 210px;align-items:center;margin-top:64px;font-size:36px}
.bar b{text-align:right;font-size:42px}.track{background:#ebf1fa;border-radius:12px;overflow:hidden;height:53px}
.fill{height:100%;background:linear-gradient(90deg,#1a55dd,#338efb);border-radius:12px;transform-origin:left}
#total{background:linear-gradient(150deg,#143d75,#081b37);color:white;padding:52px 42px}
#total .num{font-size:87px;margin:20px 0 45px;letter-spacing:-3px}#total hr{border:1px solid #ffffff36;margin-bottom:42px}
#share b{font-size:95px;color:#5cf0d1}#share p{margin-top:14px;font-size:34px}
#orders{position:absolute;right:0;top:0;width:980px;height:1080px;border-radius:38px 0 0 38px;padding:120px 80px;background:#eff5ff}
#orders .paper{margin-top:36px;padding:34px 40px}#orders h2{margin:25px 0 40px}#orders .line{padding:10px 0 14px}
#scrim{position:absolute;inset:0;background:#04163192}#orders small{display:block;margin-top:20px}
#details .grid{grid-template-columns:800px 1fr}#details .paper{height:605px}.btn{background:#1e65ee;color:white;font:720 34px N;border-radius:18px;padding:20px 32px;text-align:center;margin-top:28px}
#receipt{position:relative;background:linear-gradient(145deg,#fff,#e2f6f4);border-top:10px solid #11a78f}
#receipt .line{padding:24px 0}#receipt .num{font-size:82px;color:#077967;margin:24px 0}
#stamp{border:5px double #0a8a74;border-radius:16px;color:#0a8a74;padding:10px 25px;position:absolute;right:50px;bottom:62px;transform:rotate(-10deg)}
#equation{position:absolute;top:275px;left:110px;width:1700px;padding:62px 63px}
#equation .flex{justify-content:space-between;margin:65px 0;font-size:70px}#equation b{display:block;font-size:80px;margin-top:15px;letter-spacing:-3px}#equation small{display:block;font-size:32px}
#equation .line{background:#e8f1ff;border-radius:16px;padding:24px 30px;font-size:34px}
#cursor{position:absolute;left:0;top:0;width:61px;opacity:0;filter:drop-shadow(0 5px 6px #06183150);z-index:12}
.sub{position:absolute;bottom:36px;width:100%;text-align:center;opacity:0;z-index:98}.sub span{display:inline-block;color:white;background:#04142ef0;border-radius:18px;padding:10px 36px 14px;font:650 44px N}
#outro{padding:0}#outro .hero{padding:155px 120px}#outro h1{margin:83px 0 55px}
</style></head><body>
<main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
<video id="desk" class="clip" muted playsinline src="assets/desk.mp4" data-start="0" data-duration="@@OPEN@@" data-track-index="1"></video>
<section id="open"><div class="veil"></div><div class="hero"><div class="top"><div class="brand"></div>经营例会　 /　 示例数据</div><p>逾期未收货款</p><div class="num">$80,000</div><h1>今天，<em>先找谁催款？</em></h1></div></section>
<section id="manual"><div class="top"><div class="brand"></div>应收账款　 /　 示例数据</div><h2>要排催款顺序，先把<em>两份记录</em>对上。</h2>
<div class="grid"><div class="paper"><h3>销售订单　<small>应收金额</small></h3><div class="line">SO-1086<b>$50,000</b></div><div class="line">SO-1092<b>$20,000</b></div><div class="line">SO-1103<b>$24,000</b></div><div class="line">SO-1118<b>$8,000</b></div></div>
<div class="paper"><h3>银行收款　<small>已到账金额</small></h3><div class="line">SO-1086<b>$18,000</b></div><div class="line">SO-1092<b>$4,000</b></div><div class="line">SO-1103<b>$0</b></div><div class="line">SO-1118<b>$0</b></div></div></div></section>
<section id="ask" class="light"><div class="top"><div class="brand"></div>01　 /　 对话式查账　·　功能演示</div>
<h1>想查什么，<em>直接问。</em></h1><div class="paper" id="prompt"><div><div id="hint" style="color:#708298;position:absolute;margin-top:-32px">输入问题，或按住话筒说话…</div><div id="q1">哪些客户的美元货款逾期了？</div><div id="q2">按欠款金额，从高到低排一下。</div></div>
<div id="mic"><svg width="68" height="68" viewBox="0 0 48 48" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round"><rect x="17" y="4" width="14" height="25" rx="7"/><path d="M10 21a14 14 0 0 0 28 0M24 35v8M17 43h14"/></svg></div></div><div id="wave"></div></section>
<section id="chart" class="light"><div class="top"><div class="brand"></div>02　 /　 逾期应收　·　示例数据</div><h2>美元货款逾期排名　<small>截至 2026 年 12 月 29 日</small></h2>
<div class="grid"><div class="paper bars"><div class="top">按客户汇总<span class="pill">销售订单 ＋ 收款记录</span></div>
<div class="bar"><span>北岸家居</span><div class="track"><div class="fill"></div></div><b>$48,000</b></div>
<div class="bar"><span>松岭商贸</span><div class="track"><div class="fill" style="width:50%"></div></div><b>$24,000</b></div>
<div class="bar"><span>远湾百货</span><div class="track"><div class="fill" style="width:16.667%"></div></div><b>$8,000</b></div></div>
<div class="paper" id="total"><p>逾期合计　<small>USD</small></p><div class="num">$80,000</div><hr><div id="formula" style="position:absolute;font-size:37px;line-height:1.8">已到期的订单金额<br>减去已收款项</div><div id="share"><p>北岸家居占比</p><b>60%</b></div></div></div>
<div id="scrim"></div><div id="orders" class="paper"><span class="pill">北岸家居　 /　 2 张逾期订单</span><h2>未收合计　<em>$48,000</em></h2>
<div class="paper"><div class="line">SO-1086<b class="blue">$32,000</b></div><small>12 月 10 日到期　 ·　 查看原单 →</small></div>
<div class="paper"><div class="line">SO-1092<b>$16,000</b></div><small>12 月 18 日到期　 ·　 查看原单 →</small></div></div></section>
<section id="details"><div id="question" style="position:absolute;left:1020px;top:450px;font-size:53px"><small>客户回复</small><p style="margin:30px 0">“我们已经付过一笔了。”</p><em>这笔款，到账多少？</em></div><div class="top"><div class="brand"></div>03　 /　 原始单据核对　·　示例数据</div><h2>北岸家居　<em>SO-1086</em></h2>
<div class="grid"><div class="paper"><h3>销售订单</h3><div class="line">合同金额<b>$50,000</b></div><div class="line">付款到期日<b>2026-12-10</b></div><div class="line">收款状态<span class="pill">部分到账</span></div><div id="link" class="btn">查看收款记录　 →</div></div>
<div id="receipt" class="paper"><div class="top">银行收款水单 <span class="pill">示例凭证</span></div><div class="line">付款方<b>北岸家居</b></div><div class="line">入账日期<b>2026-12-03</b></div><div style="margin-top:42px">到账金额 · USD</div><div class="num">$18,000</div><div id="stamp">已到账</div></div></div>
<div id="equation" class="paper"><h3>尾款核对　<small>北岸家居　 /　 SO-1086</small></h3>
<div class="flex"><div><small>订单总额</small><b>$50,000</b></div>−<div><small>已到账</small><b>$18,000</b></div>＝<div class="blue"><small>待收尾款</small><b>$32,000</b></div></div>
<div class="line">跟进这张订单<span class="blue">确认剩余 32,000 美元的付款日期</span></div></div></section>
<section id="outro"><video id="port" class="clip" muted playsinline src="assets/port.mp4" data-start="@@START@@" data-duration="@@LENGTH@@" data-track-index="1"></video><div class="veil"></div>
<div class="hero"><div class="brand" style="font-size:69px"></div><h1>问一句，看清谁欠款。<br><em>点回原单，把账对清楚。</em></h1><div class="flex"><div class="btn" style="margin:0;padding:24px 49px">预约演示　→</div>　<b>sailcrm.cn</b></div></div></section>
<svg id="cursor" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#10234a" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
@@SUB@@
@@AUDIO@@
</main>
<script>
document.querySelectorAll('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
const tl=gsap.timeline({paused:true}),$=s=>document.querySelector(s),fx=SailMotionKit.transitions
function up(s,a,d=.54){tl.from(s,{opacity:0,y:42,duration:d,ease:'power3.out',stagger:.14},a)}
function pop(s,a){tl.from(s,{scale:.87,opacity:0,duration:.46,ease:'back.out(1.3)'},a)}
function click(x,y,a){
tl.fromTo('#cursor',{x:x+140,y:y+110,opacity:0},{x,y,opacity:1,duration:.55,ease:'power2.out',immediateRender:false},a-.55)
.to('#cursor',{scale:.76,repeat:1,yoyo:true,duration:.12},a-.1)
.to('#cursor',{opacity:0,duration:.22},a+.17)}
tl.set('#cursor',{opacity:0},0)
document.querySelectorAll('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
up('#open p',.1);pop('#open .num',.21);up('#open h1',2.73)
tl.to('#open .hero',{scale:1.045,duration:5.3},0)
fx.verticalSplitReveal(tl,$('#manual'),{at:5.08,duration:.85,ease:'power2.inOut'})
up('#manual h2',5.55);up('#manual .paper',6.05);up('#manual .line',6.58,.38)
tl.to('#manual .line',{backgroundColor:'#ddf8f0',duration:.22,stagger:.09,repeat:1,yoyo:true,repeatDelay:.35},8.84)
fx.radialIris(tl,$('#ask'),{at:10.56,duration:1,cx:50,cy:50})
up('#ask h1',11.1);up('#prompt',11.68)
click(1580,566,14.107)
tl.to('#mic',{scale:1.12,backgroundColor:'#037b71',duration:.3},14.1)
for(let i=0;i<40;i++){
 let e=document.createElement('i');$('#wave').append(e)
 e.style.height=(18+74*Math.abs(Math.cos(i*13.72))*Math.sin(i/40*Math.PI))+'px'
 tl.fromTo(e,{scaleY:.18},{scaleY:1,duration:.24+(i%5)*.035,repeat:18,yoyo:true},14.1+(i%5)*.064)
}
up('#wave',14.05);tl.to('#hint',{opacity:0,duration:.2},15.84)
for(const [s,a] of [['#q1',16.17],['#q2',18.67]])tl.from(s,{clipPath:'inset(0 100% 0 0)',duration:2.21,ease:'none'},a)
fx.wipeReveal(tl,$('#chart'),{at:21.28,duration:.8,direction:'up',ease:'power2.inOut'})
up('#chart>h2',21.68);up('.bars',22);pop('.bars .pill',22.54)
tl.from('.bar',{opacity:0,x:-25,stagger:.23,duration:.4},23.53)
tl.from('.fill',{scaleX:0,duration:1.34,ease:'power3.out',stagger:.26},24.21)
tl.from('.bar b',{opacity:0,y:13,duration:.4,stagger:.26},25.12)
up('#total',26.46);pop('#total .num',27.15)
tl.to('.bar:nth-child(n+3)',{opacity:.43,duration:.48},30.62)
tl.to('.bar:nth-child(2)',{scale:1.035,color:'#1356ce',duration:.53},30.8)
up('#formula',27.67);tl.to('#formula',{opacity:0,duration:.32},31.18);up('#share p',31.65);pop('#share b',34.09)
click(710,497,36.44)
tl.from('#scrim',{opacity:0,duration:.4},36.52).from('#orders',{x:1020,duration:.74,ease:'power3.out'},36.53)
up('#orders .paper',37.53)
tl.to('#orders .paper:first-of-type',{backgroundColor:'#d5e9ff',duration:.5},41.73)
tl.to('#orders .paper:nth-of-type(2)',{backgroundColor:'#deecff',duration:.48},43.55)
click(1470,417,47.28)
fx.rhombusReveal(tl,$('#details'),{at:47.31,duration:.9,ease:'power2.inOut'})
up('#details>h2',47.83);up('#details .grid>.paper:first-child',48)
up('#details .grid>.paper:first-child .line',48.27)
up('#question',49.84);up('#link',51.3)
click(536,819,53.89)
tl.to('#question',{opacity:0,duration:.29},53.91)
tl.from('#receipt',{opacity:0,rotationY:-52,transformPerspective:1500,x:90,duration:.78,ease:'power3.out'},54.12)
up('#receipt .line',54.72);up('#receipt .num',56.41);pop('#stamp',57.57)
tl.to('#details .grid',{scale:.9,opacity:0,duration:.48},59.07)
up('#equation',59.41);up('#equation .flex>div:nth-child(2)',60.23);
up('#equation .flex>div:last-child',61.4);up('#equation .line',62.67)
tl.to('#details',{scale:1.045,duration:4.6},63)
fx.wipeReveal(tl,$('#outro'),{at:67.21,duration:1.04,direction:'right',ease:'power3.inOut'})
up('#outro .brand',67.83);up('#outro h1',68.45);up('#outro .flex',71)
tl.to('#outro .btn',{scale:.96,yoyo:true,repeat:1,duration:.19},72.84)
window.__timelines={film:tl}
</script></body></html>
