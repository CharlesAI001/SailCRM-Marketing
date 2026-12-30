:root{--bg:#e9f6ff;--ink:#102b4d;--accent:#005de8}
section{background:radial-gradient(at 12% 20%,#fff,transparent 54%),linear-gradient(110deg,#cff7f7,#c6e0ff)}
#start video{object-fit:cover;left:545px;width:1375px}
#veil{background:linear-gradient(90deg,#f3fafa 24%,#e1f2f5f2 35%,transparent 65%)}
#start .brand,#start h1{position:relative}#start h1{margin:95px 0 52px;font-size:99px}
.snip{position:absolute;display:flex;align-items:center;gap:23px;font:32px R,N;padding:20px 35px;border-radius:22px;background:white;box-shadow:0 16px 42px #193e6824}
.snip b{font-size:29px;color:var(--accent)}
#s1{top:597px;left:120px;transform:rotate(-3deg)}#s2{top:735px;left:292px;transform:rotate(4deg)}#s3{right:129px;top:220px;transform:rotate(5deg)}
#q{position:absolute;left:135px;top:381px;background:var(--accent);color:white;border-radius:30px;box-shadow:0 22px 50px #14335b3e;padding:43px 76px;transform:rotate(-3deg)}
#work h2,#draft h2{margin:50px 0 47px}
.sheet{background:#ffffffed;box-shadow:0 15px 54px #164c781a;border-radius:29px;padding:37px 46px}
.src{display:flex;align-items:center;gap:37px;width:1185px;padding:28px 33px;margin-bottom:23px;min-height:159px;border:4px solid transparent}
.src b{width:230px;font:37px D,N}.src p{font:34px R,N}.src small{display:block;margin-top:10px;color:#607185}
.src img{height:112px;width:112px;object-fit:cover;border-radius:15px}
#assist{position:absolute;top:317px;right:106px;width:483px;height:565px;background:#112e60;color:white}
#assist h3{font-size:44px;margin-bottom:28px}#assist .part{border-top:1px solid #ffffff5c;font-size:32px;padding:23px 0;color:#65efd8;line-height:1.6}
#assist small{color:#bcd6ff;font-size:24px;display:block}
#read{position:absolute;left:40px;top:219px;width:402px}
#read p{margin-bottom:30px}
.btn{background:var(--accent);color:white;font:34px D,N;padding:21px 42px;display:inline-block;border-radius:15px;text-align:center}
#wave{display:flex;align-items:center;height:58px;gap:7px}#wave i{background:#125fed;width:8px;border-radius:8px}
#beam{opacity:0;position:absolute;left:120px;top:323px;background:#007efa;height:4px;width:1140px;box-shadow:0 0 23px #008aff}
#draft{background:#f1f7ff}
#grid{display:grid;grid-template-columns:2.2fr 1fr 1fr 1.3fr 1.1fr 1.2fr;align-items:center;gap:10px 20px}
#grid small{border-bottom:2px solid #dae4eb;padding-bottom:17px;color:#61718a}
#grid>div{padding-top:18px;font-size:36px}
#grid img{width:89px;height:102px;border-radius:12px;object-fit:cover}
#grid .row{font-size:33px}
#port{margin-top:38px;background:#fff0cc;color:#91450e;box-shadow:none}
#ask{position:absolute;right:106px;top:539px;width:1155px;box-shadow:0 20px 60px #0a305433}
#ask p{font:37px R;margin:19px 0 26px}
#reply{background:#dcf9ed;padding:18px 27px;border-radius:14px;font:32px R}
#save{margin-top:30px}
#draftTotal{font:65px M;color:var(--accent)}
#end{background:linear-gradient(110deg,#0b1c39,#124ba8);color:white;padding:145px 143px}
#end h1{margin:86px 0;font-size:104px}#end em{color:#6ff4d8}
#end img.product{position:absolute;right:134px;top:122px;height:760px;width:530px;object-fit:cover;border-radius:275px;box-shadow:0 31px 80px #051c3b66}
%%%
<section id="start"><video muted playsinline class="clip full" id="cup" data-start="0" data-duration="10" data-track-index="1" src="assets/s3-tumbler-vision.mp4"></video><div class="full" id="veil"></div><div class="brand"></div><h1>一笔询价，<br>散在<em>三个地方。</em></h1>
<div class="snip" id="s1"><b>聊天</b>2,000 pcs · 500 mL</div><div class="snip" id="s2"><b>▶　语音</b>激光刻标　▂▅▇▃▅▂</div><div class="snip" id="s3"><b>PDF</b>BT-01 Spec</div><h2 id="q">报个价，要切几次窗口？</h2></section>
<section id="work"><div class="bar top"><div class="brand"></div>智能录单　 /　 新建报价单　·　演示</div><h2>把三份资料，<em>一起交给助手。</em></h2>
<div class="sheet src"><b>01　聊天</b><div><p>2,000 pcs, 500 mL. Price to port?</p><small>2,000 只，500 毫升。到港价多少？</small></div></div>
<div class="sheet src"><b>02　语音</b><div><div id="wave"></div><small id="transcript">每只杯子都要激光刻上公司标志。</small></div></div>
<div class="sheet src"><b>03　规格书</b><img src="assets/product_tumbler.jpg"><div><p>BT-01  /  Stainless Steel Tumbler</p><small>双层不锈钢保温杯　·　PDF</small></div></div>
<div id="assist" class="sheet"><h3>✦　智能助手</h3><div id="read"><p>已选择 3 份资料</p><div class="btn">生成报价草稿</div></div>
<div class="part"><small>数量与容量</small>2,000 只　·　500 mL</div><div class="part"><small>定制要求</small>激光刻标</div><div class="part"><small>产品型号</small>BT-01　保温杯</div></div><div id="beam"></div></section>
<section id="draft"><div class="bar top"><div class="brand"></div>报价单草稿　 /　 QT-026　 ·　 示例报价</div><h2 id="title">三份资料，<em>填进同一行。</em></h2>
<div id="grid" class="sheet"><small>产品</small><small>容量</small><small>数量</small><small>定制</small><small>单价</small><small>合计</small>
<div class="row"><img src="assets/product_tumbler.jpg">BT-01 保温杯</div><div>500 mL</div><div>2,000 只</div><div>激光刻标</div><div id="unit">待核价</div><div id="sum">—</div></div>
<div id="port" class="sheet"><div class="bar"><strong id="portval">目的港　 /　 待确认</strong><small id="why">到港报价需要目的港信息</small></div></div>
<div class="sheet" id="ask"><em>建议追问</em><p>Which port should we quote for?</p><div class="bar"><span id="reply">Long Beach, USA.</span><div class="btn" id="send">发送追问　→</div></div></div>
<div id="save" class="bar sheet"><div>报价合计　 <span id="draftTotal">US$9,600</span></div><div class="btn" id="ok">确认保存</div></div></section>
<section id="end"><div class="brand"></div><img class="product" src="assets/product_tumbler_end.jpg"><h1>信息交给助手，<br><em>报价由你确认。</em></h1><div id="cta" class="row"><b>预约演示　→</b>sailcrm.cn</div></section>
%%%
up('#start h1',.17);pop('#s1',1.33);pop('#s2',2.98);pop('#s3',4.78);off('#start h1',6.18);pop('#q',6.62)
reveal('#work',9.96,'up');up('#work h2',10.43);up('#assist',11);up('.src',12.35);pop('#read',13.35)
click(1498,657,14.85);off('#read',15.1);txt('#work h2','逐项提取，核对原文。',15.67)
for(let i=0;i<44;i++){const el=document.createElement('i');el.style.height=12+42*Math.abs(Math.sin(i*19.16)*Math.cos(i*3.3))+'px';$('#wave').append(el);tl.to(el,{scaleY:.3,repeat:10,yoyo:true,duration:.29+i%4*.021},21+i*.016)}
;[16.2,21.11,26.42].forEach((a,i)=>{
let e=all('.src')[i];tl.to(e,{borderColor:'#2687ef',duration:.3},a).to(e,{borderColor:'#ffffff00',duration:.3},a+4.1)
tl.fromTo('#beam',{opacity:0,y:i*185},{opacity:1,y:i*185+148,duration:1.13,immediateRender:false},a).to('#beam',{opacity:0,duration:.28},a+1.13)
up(all('.part')[i],[17.34,22.98,29.8][i])})
up('#transcript',22.55);reveal('#draft',31.93,'split');up('#title',32.24);up('#grid',32.66);up('#grid>div',33.76)
up('#port',37.39);txt('#title','还缺一项：目的港。',38.8);pulse('#portval',41.4)
up('#ask',43.24);up('#ask p',44.75);click(1640,765,48.3);txt('#send','已发送',48.51);pop('#reply',49.5);off('#ask',51.3)
txt('#portval','目的港　 /　 美国长滩港',51.92);txt('#why','客户已确认',51.92);tl.to('#port',{backgroundColor:'#d8f6ee',color:'#08644e',duration:.4},51.9)
txt('#title','核对单价，再确认保存。',52.3);txt('#unit','$4.80',54.36);pulse('#unit',54.38);txt('#sum','$9,600',57.23);up('#save',57.28);pulse('#draftTotal',58.25);click(1655,834,61.8);txt('#ok','✓ 已保存',62)
reveal('#end',63.3,'iris');up('#end .brand,#end h1,#end .product',63.64);up('#cta',66.88)
