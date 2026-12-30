:root{--bg:#151620;--ink:#fff;--accent:#fc4838}
#start,#practice{background:linear-gradient(114deg,#1249bf 49.8%,white 49.9% 50.1%,#d33223 50.2%)}
#start:before,#practice:before{content:'';position:absolute;inset:0;background:radial-gradient(#06061b30 2px,transparent 2.5px);background-size:14px 14px}
.top{position:relative}
.player{position:absolute;top:190px;text-align:center;width:730px}
#buyer{left:83px}#rep{right:83px}
.player img{width:338px;height:338px;object-fit:cover;border:10px solid white;border-radius:50%;box-shadow:0 16px 0 #03052648}
.player p{font:40px D,N;margin:25px 0 29px}
.player h2{font-size:63px}
#vs{position:absolute;left:840px;top:334px;transform:skewX(-10deg);background:#111322;color:#ffe650;padding:10px 46px;font:136px T}
#pause{position:absolute;left:158px;right:158px;top:354px;background:#11131af7;text-align:center;transform:rotate(-5deg);padding:41px;border-top:7px solid #ffe650;border-bottom:7px solid #ffe650}
#pause b{font:124px T;color:#ffe650;vertical-align:middle}
#game{background:#151620}
#game h2{margin:48px 0 54px}
#replay{background:#272937;padding:45px 60px;display:flex;justify-content:space-between;align-items:center;border-left:10px solid #356cfa}
#replay p{font:44px R}
.btn{font:36px D,N;background:#174fda;padding:19px 36px;display:inline-block;transform:skewX(-6deg)}
#scores{display:grid;grid-template-columns:1fr 365px 1fr;margin-top:46px;align-items:center;text-align:center}
.score{padding:33px 17px;background:#153fa9;transform:skewX(-5deg)}
.score:last-child{background:#c6251b}.score b{display:block;font:142px T;line-height:1.17}
#minus{font:86px T;color:#ffde48}
#tactics{background:linear-gradient(120deg,#0b5644,#133d3b)}
#board{position:absolute;inset:160px 100px 148px;border:4px solid #ffffff47;overflow:hidden}
#board:before{content:'';position:absolute;top:0;bottom:0;left:50%;border-left:4px solid #ffffff30}
#board:after{content:'';position:absolute;top:50%;left:50%;width:500px;height:500px;border-radius:50%;border:4px solid #ffffff30;transform:translate(-50%,-50%)}
#board h2{position:absolute;top:70px;left:0;right:0;text-align:center}
#plays{display:flex;gap:169px;justify-content:center;position:relative;top:262px;z-index:2}
#plays div{border:8px solid white;background:#126654;border-radius:50%;width:196px;height:196px;display:grid;place-items:center;font:53px D,N}
#playline{position:absolute;top:267px;left:297px}
#move{position:absolute;bottom:63px;left:0;right:0;text-align:center;font:55px D,N;color:#ffe97a}
#coach{background:#eef2ff;color:#111e3f}
#coach h2{margin:55px 0}
#compare{display:grid;grid-template-columns:1fr 1.22fr;gap:36px}
#compare article{padding:47px;background:#17213b;color:white;height:533px;border-top:10px solid #edb427}
#compare article:last-child{background:white;color:#162a53;border-color:#1f50cc}
#compare h3{font-size:39px;margin-bottom:35px}
#compare p{font-size:42px;line-height:1.55}#compare .english{font:42px/1.43 R}
#compare .btn{color:white;margin-top:34px;font-size:30px}
#compare small{display:block;margin-top:23px;color:#b3c6fc}
#offer{position:absolute;top:315px;left:106px;right:106px}
#offer .row{background:white;padding:35px 44px;font:34px R,N}
#offer img{width:99px;height:99px;object-fit:cover;border-radius:50%}
#tiers{margin:28px 0;justify-content:center;gap:72px}
#tiers b{font:96px T;color:#164ece}
#proposal{font:38px R,N;background:#174ac7;color:white;padding:27px 41px;line-height:1.45}
#practice{background:linear-gradient(120deg,#113b9a,#15203c)}
#practice h1{font-size:91px;margin-top:87px}
#practice .row img{width:383px;height:383px;object-fit:cover;border-radius:50%;border:10px solid white}
#practice .row{gap:84px;margin-top:64px}
#practice p{font-size:61px;line-height:1.47}
#practice small{display:block;color:#ffd951;font-size:33px;margin-bottom:31px}
#review{background:#faf8f0;color:#161922}
#review h2{margin:48px 0}
.reviewrow{display:grid;grid-template-columns:348px 1fr;align-items:center;padding:54px 40px;background:white;border-left:12px solid var(--c);margin-top:31px}
.reviewrow b{font:48px D,N;color:var(--c)}
.reviewrow p{font-size:44px}.reviewrow small{display:block;margin-top:18px;color:#484e5e}
#end{background:linear-gradient(112deg,#142558 64%,#235ae7 64%)}
#end .brand{font-size:65px;margin:90px 0}#end .brand img{width:86px}
#end h1{margin-bottom:88px;font-size:92px}
#end em{color:#ffe058}
#end #winner{position:absolute;right:113px;top:220px;width:532px;height:532px;border-radius:50%;border:12px solid white;object-fit:cover}
%%%
<section id="start"><div class="top bar"><div class="brand"></div>谈判现场　 /　 模拟对话</div>
<div class="player" id="buyer"><img src="assets/buyer_mark_tight.jpg"><p>采购商　 /　 Mark</p><h2>别家便宜 10%，<br>你能跟吗？</h2></div>
<div id="vs">VS</div><div class="player" id="rep"><img src="assets/sales_overwhelmed_tight.jpg"><p>销售新人　 /　 Leo</p><h2>没问题，<br>给您打九折！</h2></div>
<div id="pause"><h2>先等等！这一句，少了 <b>$1,000</b></h2></div></section>
<section id="game"><div class="top bar"><div class="brand"></div>01　 /　 砍价回放</div>
<h2>这句回复，代价是多少？</h2>
<div id="replay"><p>“Sure, we can offer 10% off.”</p><div class="btn">九招销售教练　→</div></div>
<div id="scores"><div class="score">原报价　1,000 件 × $10<b>$10,000</b></div><div id="minus">− $1,000</div><div class="score">打九折　1,000 件 × $9<b>$9,000</b></div></div></section>
<section id="tactics"><div class="top bar"><div class="brand"></div>02　 /　 教练战术板</div>
<div id="board"><h2>两份报价，比的是同样的东西吗？</h2>
<svg id="playline" width="1140" height="217"><path d="M160 95Q311 -28 522 95T910 95" stroke="#ffdf56" stroke-width="8" fill="none" stroke-dasharray="18 17"/></svg>
<div id="plays"><div>材质</div><div>包装</div><div>交期</div></div>
<div id="move">第 5 招　 /　 引导指标</div></div></section>
<section id="coach"><div class="bar top"><div class="brand"></div>03　 /　 回复建议　·　示例</div><h2 id="title">内部建议和客户回复，分开看。</h2>
<div id="compare"><article><h3>仅自己可见　 /　 策略</h3><p>先核实对方的报价条件，再考虑是否调价。</p><small>别提前承诺折扣。</small></article>
<article><h3>发给客户　 /　 英文草稿</h3><p class="english">Does the other offer include the same materials, packaging and delivery schedule?</p><div class="btn">检查回复　→</div></article></div>
<div id="offer"><div class="row"><img src="assets/buyer_mark_tight.jpg">Mark　 /　 Yes, the specs are identical.　规格相同。</div>
<div id="tiers" class="row"><b>1,000</b> 件　→　<b>2,000</b> 件</div>
<div id="proposal">Would you consider 2,000 units so we can review volume pricing?<br>如果增至两千件，您愿意一起看看阶梯报价吗？</div></div></section>
<section id="practice"><div class="bar top"><div class="brand"></div>04　 /　 模拟陪练</div>
<h1>换你来接下一句。</h1><div class="row"><img src="assets/buyer_mark_tight.jpg"><div><small>AI 扮演采购商　 /　 Mark</small><p>“数量不变，<br>你还能给我什么方案？”</p></div></div></section>
<section id="review"><div class="bar top"><div class="brand"></div>05　 /　 对话复盘</div>
<h2>把建议放回原话里。</h2>
<div class="reviewrow" style="--c:#c7322d"><b>过早让价</b><p>“没问题，给您打九折。”<small>没问清条件，就先承诺了折扣。</small></p></div>
<div class="reviewrow" style="--c:#0b7558"><b>换个问法</b><p>“材质、包装和交期都相同吗？”<small>先确认报价口径，再讨论数量和价格。</small></p></div></section>
<section id="end"><div class="brand"></div><img id="winner" src="assets/sales_winner_tight.jpg"><h1>九招销售教练<br><em>把砍价变成实战训练。</em></h1><div class="row" id="cta"><b>预约演示　→</b>sailcrm.cn</div></section>
%%%
pop('#buyer img',.12);up('#buyer p,#buyer h2',.61);pop('#vs',2.62);pop('#rep img',4.76);up('#rep p,#rep h2',5.32)
tl.from('#pause',{scale:2.1,opacity:0,duration:.38,ease:'power4.in'},7.46);pulse('#pause b',8.86)
reveal('#game',11.6,'split');up('#game h2,#replay',11.94);click(1581,402,14.68);pulse('#replay .btn',14.71)
up('.score:first-child',16.95);up('.score:last-child',19.32);pop('#minus',20.62);pulse('#minus',22)
reveal('#tactics',23.31,'up');up('#board h2',23.59)
all('#plays div').forEach((e,i)=>pop(e,25.75+i*.85))
tl.from('#playline',{clipPath:'inset(0 100% 0 0)',duration:1.8},25.97)
up('#move',29);pulse('#move',31.32)
reveal('#coach',34,'right');up('#title',34.2);up('#compare article:first-child',34.63);up('#compare article:last-child',36.54);up('#compare .btn',39);click(1060,722,40.34)
off('#compare',41.25);txt('#title','规格相同，再谈数量。',41.63)
up('#offer .row:first-child',41.76);up('#tiers',43.89);pop('#tiers b:last-child',47.98);up('#proposal',48.95)
reveal('#practice',52.1,'iris');up('#practice h1',52.47);pop('#practice .row img',53.85);up('#practice small',54.52);up('#practice p',55.52)
reveal('#review',59,'up');up('#review h2',59.42);up('.reviewrow:nth-child(3)',60.34);up('.reviewrow:last-child',62.43)
reveal('#end',67.35,'left');pop('#winner',67.69);up('#end .brand,#end h1',67.87);up('#cta',70.93)
