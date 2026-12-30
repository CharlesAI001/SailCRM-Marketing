:root{--bg:#f9f5ed;--ink:#492537;--accent:#9a2846}
#start{background:linear-gradient(104deg,#f8f2e653,#e8dfca52),url(assets/legacy_paper_tex.jpg) center/cover}
#left{position:absolute;top:216px;left:108px}
#left h1{font:900 94px/1.29 'Songti SC',N;letter-spacing:0}
#left b{font:162px/1 P}
#left p{font-size:37px;margin-top:47px}
#doc{position:absolute;z-index:8;top:134px;left:820px;width:990px;height:795px;box-shadow:5px 8px #dbd7ce,11px 14px #fffdf8,12px 25px 63px #35232e35;background:#fffefa;color:#2b2330;padding:48px 51px;font:29px B,N;transform-origin:center}
#doc:before{content:'';display:block;background:#862040;height:12px;position:absolute;top:0;left:0;right:0}
#company{display:flex;align-items:center;gap:20px}
#logo{width:83px;height:83px;display:grid;place-items:center;background:#882541;color:#fff;font:60px P}
#company b{font:30px P;color:#742039}
#company small{display:block;font:23px B;color:#786874;margin-top:7px}
#num{text-align:right}#num small{font:18px M;display:block;letter-spacing:2px}
#code{font:30px B}
#doc h3{font:49px P;letter-spacing:4px;margin:35px 0 22px;text-align:center;color:#742039}
#buyer{font-size:25px;margin-bottom:21px}
#table{display:grid;grid-template-columns:2.2fr 1fr 1fr 1fr;border-bottom:2px solid #a39497}
#table span{display:flex;align-items:center;padding:13px 14px}
#table .th{font:25px B;background:#70213c;color:white}
.val{height:93px;font:28px B,N;white-space:nowrap}
#total{margin-left:auto;margin-top:15px;background:#f6efed;padding:10px 18px;font:32px B,N;width:445px}
#delivery{font-size:27px;color:#7d1b3f;border-left:5px solid #7d1b3f;padding-left:16px;margin-top:16px}
#foot{position:absolute;bottom:39px;left:51px;right:51px;border-top:1px solid #baadb0;padding-top:19px;font:23px B}
#stamp{border:6px double #b53d51;color:#aa2e4a;transform:rotate(-9deg);font:25px M;letter-spacing:2px;padding:12px 24px;opacity:.87}
#foot small{display:block;font-size:20px}
#desk{background-color:#e7e5e0;background-image:linear-gradient(#33232c0c 1px,transparent 1px),linear-gradient(90deg,#33232c0c 1px,transparent 1px);background-size:34px 34px}
#desk .bar{font-size:28px}
#tools{position:absolute;top:165px;left:105px;width:610px;height:751px;background:#442538;color:white;padding:48px 45px;border-radius:9px}
#tools h2{font-size:59px;line-height:1.36;margin-top:30px}
#tools small{color:#f5cdaf;font-size:28px}
#actions{position:absolute;left:45px;right:45px;top:309px}
#file{font-size:34px;border-bottom:2px solid #fff4;padding-bottom:22px}
#formats{display:flex;gap:16px;margin:40px 0}
#formats b{font:29px B,N;background:#fff2;padding:12px 23px;border-radius:5px}
.btn{background:#f5cdaf;color:#502038;display:inline-block;font:36px D,N;padding:20px 42px;border-radius:6px}
#steps,#fieldnotes,#request,#exports{position:absolute;top:306px;left:45px;right:45px}
#steps p{padding:23px 0;font-size:36px;border-bottom:1px solid #fff4}
#steps b{color:#f5cdaf;margin-right:27px}
#fieldnotes p{font:33px/1.7 N;margin-bottom:32px}
#fieldnotes em{color:#ffdcbe}
#request p{background:#fffaf2;color:#513043;padding:24px;font-size:34px;margin-bottom:41px}
#request small{display:block;margin-top:28px}
#exports p{font-size:34px;margin:42px 0 28px}
#exports b{display:inline-block;border:2px solid #ffe5ca;margin:7px;padding:12px 19px;font:32px B}
#scan{height:4px;width:100%;background:#d55036;box-shadow:0 0 18px #d55036;position:absolute;left:0;top:13px;opacity:0}
#end{background:#592039;color:white;padding:151px 121px}
#end .brand{font-size:68px}#end .brand img{width:85px}
#end h1{margin:89px 0;font:900 96px/1.28 'Songti SC',N}
#end em{color:#f9cea5}
#cta b{background:#f9cea5;color:#592039}
#gridline{position:absolute;inset:42px;border:1px solid #ffd1aa80;pointer-events:none}
%%%
<section id="start"><div class="top bar"><div class="brand"></div>老样单　 /　 示例文件</div>
<div id="left"><h1>用了 <b><em>8</em></b> 年的<br>英文报价单，<br>还得重排？</h1><p>标志、单号、签章，都要保留。</p></div></section>
<section id="desk"><div class="top bar"><div class="brand"></div>打印模板　 /　 版式演示</div>
<div id="tools"><small id="chapter">01　 /　 导入老样单</small><h2 id="title">先选一张<br>以前的报价单。</h2>
<div id="actions"><div id="file">☑　英文报价单_旧版.xlsx</div><div id="formats"><b>Excel</b><b>PDF</b><b>清晰照片</b></div><div class="btn" id="upload">上传样单　→</div></div>
<div id="steps"><p><b>01</b>公司标志与抬头</p><p><b>02</b>明细列顺序</p><p><b>03</b>条款和签章</p></div>
<div id="fieldnotes"><p id="note">产品名称、数量、单价、金额<br><em>随报价单更新</em></p><div class="btn" id="test">套用新报价　→</div></div>
<div id="request"><p>“请把交期放在总金额下方。”</p><div class="btn" id="apply">更新预览</div><small id="done">✓　交期位置已调整</small></div>
<div id="exports"><div class="btn" id="save">保存模板</div><p>选择导出格式</p><b>PDF</b><b>Word</b><b>Excel</b></div>
</div></section>
<section id="end"><div id="gridline"></div><div class="brand"></div><h1>老格式留下来，<br><em>新订单直接套用。</em></h1><div id="cta" class="row"><b>预约演示　→</b>sailcrm.cn</div></section>
<div id="doc">
<div class="bar" id="heading"><div id="company"><div id="logo">H</div><div><b>Harborline Export Co.</b><small>18 Harbor Road, Ningbo, China</small></div></div><div id="num"><small>QUOTE NO.</small><span id="code">QT-018</span></div></div>
<h3>QUOTATION</h3><div class="bar" id="buyer"><span id="client">To: Atlas Imports</span><span>Currency: USD</span></div>
<div id="table"><span class="th">Description</span><span class="th">Qty</span><span class="th">Unit Price</span><span class="th">Amount</span>
<span class="val" id="product">Travel Mug · 350 mL</span><span class="val" id="qty">500</span><span class="val" id="price">$5.00</span><span class="val" id="amount">$2,500</span></div>
<div class="bar" id="total">TOTAL (USD)<span id="sum">$2,500</span></div>
<div id="delivery">Delivery: 30 days after deposit</div>
<div class="bar" id="foot"><div><small>Payment terms</small>30% deposit, 70% before shipment<div id="oldDate">Delivery: 30 days after deposit</div></div><div id="stamp">SAMPLE</div></div>
<div id="scan"></div></div>
%%%
function stage(label,title,a){txt('#chapter',label,a);tl.set('#title',{innerHTML:title},a);tl.fromTo('#title',{y:23,opacity:0},{y:0,opacity:1,duration:.42,immediateRender:false},a)}
function flash(s,a,d=1){tl.to(s,{backgroundColor:'#ffe194',duration:.32,repeat:1,yoyo:true,repeatDelay:d},a)}
tl.fromTo('#doc',{x:460,y:160,rotation:14,opacity:0},{x:0,y:0,rotation:3.4,opacity:1,duration:1.05,ease:'power3.out'},.09)
up('#left h1',.15);up('#left p',3.53)
pulse('#logo',7.04);flash('#company',7.04,.32);flash('#num',8.46,.52);pulse('#stamp',9.8)
tl.to('#doc',{rotation:0,duration:1.12},11.95)
reveal('#desk',12.66,'right');up('#tools',12.91);up('#file',15.38);click(298,499,16.35)
all('#formats b').forEach((e,i)=>pop(e,18.38+i*.97))
up('#upload',21.65);click(307,751,22.82);off('#actions',23.14)
stage('02　 /　 核对版式','先看抬头，<br>再看明细。',23.68)
tl.fromTo('#scan',{opacity:1,y:0},{opacity:1,y:758,duration:1.62,ease:'power1.inOut',immediateRender:false},23.38).to('#scan',{opacity:0,duration:.22},25.02)
up('#steps p:first-child',25.1);flash('#heading',25.36,3.3)
up('#steps p:nth-child(2)',30.39)
all('.val').forEach((e,i)=>flash(e,31.41+i*.83,.62))
up('#steps p:nth-child(3)',35.17);off('#steps',36.51)
stage('03　 /　 绑定字段','旧数据，<br>换成可变字段。',36.98)
up('#note',38.17)
const labels=['产品名称','数量','单价','金额','合计'],values=['BT-01 Tumbler · 500 mL','2,000','$4.80','$9,600','$9,600']
;['#product','#qty','#price','#amount','#sum'].forEach((s,i)=>{
 txt(s,'{'+labels[i]+'}',39.05+i*.31)
 tl.set(s,{color:'#114ab9',backgroundColor:'#dfedff'},39.05+i*.31)
 const a=[43.48,43.96,45.23,46.75,46.96][i];txt(s,values[i],a);tl.set(s,{color:'#27232a',backgroundColor:'#fff0c9'},a);tl.to(s,{backgroundColor:'#fffefa',duration:.42},a+.84)
})
txt('#code','{报价单号}',39.52);txt('#client','To: {客户名称}',39.66)
up('#test',41.29);click(312,653,42.95);txt('#client','To: Pacific Trading',43.42)
txt('#test','预览新报价',43.45);txt('#code','QT-026',43.53);stage('04　 /　 新单预览','看新订单，<br>怎样填进老表。',43.63)
txt('#note','2,000 只 × $4.80',45.21);txt('#note','2,000 只 × $4.80 = $9,600',46.98)
flash('#num',49.31,1.4);flash('#foot',52.14,1.8);pulse('#stamp',53.7)
off('#fieldnotes',55.07);stage('05　 /　 文字微调','交期放在哪儿？',55.6)
flash('#oldDate',55.82,1.59);up('#request p',56.46);up('#apply',58.05);click(274,654,58.85)
tl.to('#oldDate',{opacity:0,duration:.29},59.16);up('#delivery',59.42);flash('#delivery',59.84,.72);up('#done',60.06)
off('#request',60.89);stage('06　 /　 保存与导出','下次开单，<br>直接套用。',61.31);up('#save',61.6);click(279,514,62.65);txt('#save','✓　已保存',62.88)
up('#exports p,#exports b',63.65);pulse('#exports b:first-of-type',64.74)
tl.to('#doc',{scale:.78,rotation:5,x:171,duration:1.11,ease:'power2.inOut'},66.32)
reveal('#end',66.96,'up');up('#end .brand,#end h1',67.26);up('#cta',70.62)
