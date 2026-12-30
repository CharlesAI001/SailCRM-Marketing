:root{--bg:#311647;--ink:#fff6fb;--accent:#a32c72}
#start,#end{background:radial-gradient(ellipse at 50% 45%,#874273,#3e184d 74%)}
#orbit{position:absolute;inset:0}
#orbit i{position:absolute;left:50%;top:50%;border:3px solid #ffb4dc44;border-radius:50%;transform:translate(-50%,-50%)}
#center{position:absolute;left:0;right:0;top:313px;text-align:center}
#center b{font:174px/1.2 M;letter-spacing:-9px;color:#ffdfa3}
#center h2{font-size:67px;margin-top:20px}
.bub{position:absolute;border-radius:48px 48px 48px 6px;background:#fff6f3;color:#371640;padding:27px 35px;font-size:37px;box-shadow:0 17px 48px #2208354d}
.bub b{font-size:28px;color:var(--c);display:block;margin-bottom:5px}
#r1{left:93px;top:201px;transform:rotate(-7deg)}#r2{right:116px;top:190px;transform:rotate(6deg)}
#r3{left:155px;top:724px;transform:rotate(5deg)}#r4{right:122px;top:707px;transform:rotate(-5deg)}
#question{position:absolute;left:0;right:0;top:322px;text-align:center}
#question h2{color:#ffdfa3;font-size:91px;margin-top:32px}
#inbox{background:#f5edf6;color:#382244;padding:51px 106px}
#inbox h2{font-size:63px;margin:29px 0 42px}
#desktop{display:grid;grid-template-columns:540px 1fr;background:white;border-radius:38px;overflow:hidden;height:668px;box-shadow:0 34px 90px #67286820}
#rail{background:#391945;padding:35px 26px;color:white}
#rail>p{font-size:30px;padding:0 19px 21px;color:#dfcce6}
.ch{display:flex;gap:19px;align-items:center;padding:19px 15px;height:132px;border-radius:19px}
.ch b{font-size:33px}.ch small{display:block;color:#f3d7f1;font-size:25px}
.icon{display:grid;place-items:center;min-width:74px;height:74px;background:var(--c);border-radius:50%;font:32px M;color:white}
#chat{position:relative;overflow:hidden;padding:36px 55px}
#chat .bar{padding-bottom:22px;border-bottom:2px solid #efe6ec}
#channel{border-radius:40px;color:white;padding:10px 25px;background:#027b5a;font-size:27px}
#placeholder{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:white}
#placeholder h3{font-size:62px;margin:36px 0}
#dots{display:flex;justify-content:center;gap:17px}
#dots i{width:58px;height:58px;border-radius:50%}
#thread{margin-top:30px}
.message{font:34px/1.44 R,N;background:#f4eff6;border-radius:0 26px 26px 26px;padding:22px 31px;max-width:992px;width:fit-content}
.message small{font:560 29px N;display:block;color:#8b3169;margin-top:12px}
#file,#answer{margin-top:21px;margin-left:auto;background:#fddde9;border-radius:24px 24px 0 24px}
#file{font-size:32px}#file b{font-size:28px;background:#bd3566;color:white;padding:8px 12px;border-radius:9px}
#hint{position:absolute;bottom:48px;left:55px;color:#683885;font-size:32px}
#pair{opacity:0;position:absolute;inset:0;background:#fff8f4;display:flex;justify-content:center;align-items:center;gap:74px}
#pair h3{margin:18px 0 32px}
#scan{width:265px;height:265px;border:16px solid white;box-shadow:0 15px 50px #48153124;display:grid;grid-template-columns:repeat(21,1fr);grid-template-rows:repeat(21,1fr);position:relative}
#laser{position:absolute;left:0;right:0;height:4px;background:#ff4584;box-shadow:0 0 13px #ff4584}
#today{position:absolute;inset:124px 0 0;padding:46px 55px;background:white}
#today p{font-size:28px;color:#7e6a84;text-align:center;margin-bottom:23px}
#today .message{margin:16px auto}
#return{font:38px D,N;text-align:center;margin-top:70px;color:#7d2971}
#end{text-align:center;padding-top:168px}#end .brand,#end #cta{justify-content:center}
#end .brand{font-size:70px}#end .brand img{width:92px}#end h1{margin:79px 0 60px}#end em{color:#ffdfa3}
#end #cta b{background:#ffdfa3;color:#361447;border-radius:50px}
.float{position:absolute;font:57px M;width:143px;height:143px;border-radius:50%;display:grid;place-items:center;background:var(--c);box-shadow:0 15px 32px #12032138}
%%%
<section id="start"><div id="orbit"></div><div class="brand"></div>
<div id="center"><b>09:00</b><h2>四个平台，同时来消息。</h2></div>
<div class="bub" id="r1" style="--c:#00795c"><b>WhatsApp</b>有最新产品目录吗？</div>
<div class="bub" id="r2" style="--c:#bc5412"><b>阿里国际站</b>样品什么时候发？</div>
<div class="bub" id="r3" style="--c:#275bd7"><b>Facebook</b>还有别的颜色吗？</div>
<div class="bub" id="r4" style="--c:#076d98"><b>LinkedIn</b>明天视频聊一下？</div>
<div id="question"><h3>同事接班时问你</h3><h2>“客户要的是哪份文件？”</h2></div></section>
<section id="inbox"><div class="top bar"><div class="brand"></div>全渠道沟通　 /　 示例会话</div><h2 id="title">四个渠道，在一处看。</h2>
<div id="desktop"><div id="rail"><p>渠道　 /　 客户</p></div>
<div id="chat"><div class="bar"><b id="person">Lucía García</b><div id="channel">WhatsApp</div></div>
<div id="thread"><div id="incoming" class="message"><span id="raw">¿Me envías el catálogo actualizado?</span><small id="translation">译文　可以把最新版目录发给我吗？</small></div>
<div id="file" class="message"><b>PDF</b>　Catalog_2026.pdf</div>
<div class="message" id="answer">Aquí tienes el catálogo actualizado.<small>新版目录已发，请查收。</small></div></div>
<div id="hint">文件和对话保留在同一会话里</div>
<div id="placeholder"><div id="dots"><i style="background:#0ca881"></i><i style="background:#fe922c"></i><i style="background:#3f78f9"></i><i style="background:#16739d"></i></div><h3>从左侧选择消息来源</h3><small>按渠道查看客户对话</small></div>
<div id="pair"><div id="scan"><div id="laser"></div></div><div><small>首次连接　 /　 扫码示意</small><h3>手机扫码，电脑回复。</h3><em id="paired">✓　WhatsApp 已连接</em></div></div>
<div id="today"><p>今天　09:05</p><div class="message">¿Puedo volver a ver el catálogo de ayer?<small>昨天的目录还能再看一下吗？</small></div><div id="return">↑　查看昨天的对话</div></div>
</div></div></section>
<section id="end"><div class="brand"></div><h1>消息分头来，<br><em>跟进有出处。</em></h1><div id="cta" class="row"><b>预约演示　→</b>sailcrm.cn</div></section>
%%%
const names=['WhatsApp','阿里国际站','Facebook','LinkedIn'],colors=['#008766','#ce5a10','#2a60ce','#026b99'],people=['Lucía García','Alex Lee','Emma Park','Noah Kim'],icons=['WA','阿','f','in']
for(let i=0;i<4;i++){
 const w=470+i*390
 $('#orbit').insertAdjacentHTML('beforeend','<i style="width:'+w+'px;height:'+w+'px"></i>')
 $('#rail').insertAdjacentHTML('beforeend','<div class="ch"><div class="icon" style="--c:'+colors[i]+'">'+icons[i]+'</div><div><b>'+names[i]+'</b><small>'+people[i]+'</small></div></div>')
 $('#end').insertAdjacentHTML('beforeend','<div class="float" style="--c:'+colors[i]+';left:'+[192,1533,301,1463][i]+'px;top:'+[240,207,690,704][i]+'px">'+icons[i]+'</div>')
}
for(let i=0;i<441;i++)$('#scan').insertAdjacentHTML('beforeend','<i style="background:'+(Math.sin(i*82.3)+Math.cos(i*2.34)>0?'#30223a':'white')+'"></i>')
up('#center b',.14);up('#center h2',1.81)
all('.bub').forEach((e,i)=>{pop(e,.36+i*.66);tl.to(e,{y:-22,duration:1.32+i*.2,repeat:3,yoyo:true},3.1)})
off('#center',5.81);up('#question h3,#question h2',6.28)
tl.to('.bub',{x:i=>[650,-645,630,-620][i],y:i=>i<2?260:-250,rotation:0,scale:.36,opacity:0,duration:.76,ease:'power3.in'},9.68)
reveal('#inbox',10.84,'iris');up('#title',11.21);up('#desktop',11.8);up('#dots i',12.71)
up('.ch',13.21)
all('.icon').forEach((e,i)=>pulse(e,[16.7,18.14,19.34,20.17][i]))
function active(i,a){tl.set('.ch',{backgroundColor:'transparent'},a);tl.to(all('.ch')[i],{backgroundColor:'#7a4078',duration:.23},a);txt('#person',people[i],a);txt('#channel',names[i],a);tl.set('#channel',{backgroundColor:colors[i]},a)}
click(381,435,22.13);active(0,22.19);off('#placeholder',22.24)
up('#incoming',23.46);up('#translation',26.03)
tl.fromTo('#pair',{opacity:0,x:880},{opacity:1,x:0,duration:.53},29.42)
tl.from('#laser',{y:218,duration:1.2,yoyo:true,repeat:1},29.92)
pop('#paired',32.51);off('#pair',33.61);txt('#title','回到电脑，发出最新目录。',34)
pulse('#person',34.93);pop('#file',36.4);up('#answer',38.14);up('#hint',39.48)
function thread(i,a,raw,tr,tip){
 active(i,a);txt('#raw',raw,a);txt('#translation','译文　'+tr,a);txt('#hint',tip,a)
 tl.fromTo('#incoming',{x:87,opacity:0},{x:0,opacity:1,duration:.39,immediateRender:false},a)
}
off('#file,#answer',40.9);txt('#title','切换渠道，分清每条需求。',40.84)
click(380,566,41.4);thread(1,41.53,'When can you ship the samples?','样品什么时候能发货？','待跟进　 /　 确认样品交期')
click(380,700,47.9);thread(2,47.96,'Do you have any other colors?','还有别的颜色吗？','待跟进　 /　 提供产品色卡')
click(380,829,50.62);thread(3,50.69,'Can we have a video call tomorrow?','明天可以视频聊一下吗？','待跟进　 /　 约定会议时间')
pulse('#channel',52.46)
active(0,54.56);txt('#title','第二天，客户又来问目录。',54.54)
tl.from('#today',{opacity:0,y:355,duration:.37},54.46)
up('#today .message',55.24);up('#return',57.54)
txt('#raw','¿Me envías el catálogo actualizado?',56);txt('#translation','译文　可以把最新版目录发给我吗？',56);txt('#hint','昨天　09:00',56)
tl.set('#file,#answer',{opacity:1,y:0},57)
click(1217,697,59.32)
tl.to('#today',{y:622,duration:.76},59.45)
tl.fromTo('#thread',{y:-125,opacity:0},{y:0,opacity:1,duration:.84,immediateRender:false},59.45)
txt('#title','同一会话，找到昨天的原话和文件。',59.87);pulse('#file',62.4)
reveal('#end',65.11,'split');up('#end .brand,#end h1',65.43);up('#cta',68.1)
all('.float').forEach((e,i)=>{pop(e,65.56+i*.27);tl.to(e,{y:28,rotation:9,repeat:2,yoyo:true,duration:1.4},67.19)})
