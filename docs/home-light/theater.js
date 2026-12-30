const movies=FILMS_DATA, player=$('#feature')
let selected=0
const clock=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')
function choose(i){
 selected=i
 const [slug,title,question,cover,chapters,duration]=movies[i]
 player.pause()
 player.controls=false
 $('#watch').hidden=false
 const [first,last,tint]=[
 ['从第一条询盘','到最后一笔回款','#bed9f6'],
 ['找到海外买家','联系采购负责人','#b3ecde'],
 ['客户要求降价','怎么保住利润？','#ccdcff'],
 ['沿用老模板','快速生成报价单','#dcd3fb'],
 ['一笔订单','到底赚了多少？','#b2e7d8'],
 ['改表格、调权限','团队自己来','#c9ddfa']][i]
 const intro=$('#intro')
 intro.hidden=false
 intro.style.setProperty('--tint',tint)
 intro.innerHTML=(i?'<img alt="" class="shot" src="'+slug+'.jpg">':'<img alt="" class="photo" src="../../public/images/editorial/trade-manufacturing-chain.jpg">')+'<div class="copy">'+title+'　/　'+clock(Math.round(duration))+'<strong>'+first+'<br><b>'+last+'</b></strong></div>'
 intro.onclick=playSelected
 player.poster=slug+'.jpg'
 player.src='V'+(i+1)+'-'+slug+'-light.mp4'
 player.setAttribute('aria-label',title)
 $('#download').href=player.src
 $('#desc').textContent='V'+(i+1)+'　·　'+title+'　/　'+clock(Math.round(duration))+'　有声版'
 $('.cuts').replaceChildren()
 chapters.forEach(([time,label])=>{
 const btn=document.createElement('button')
 btn.innerHTML='<small>'+clock(time)+'</small>'+label
 btn.onclick=()=>{player.currentTime=time;playSelected()}
 $('.cuts').append(btn)
 })
 all('.choices button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 sync()
}
function sync(){
 let active=0
 movies[selected][4].forEach(([s],j)=>{if(player.currentTime>=s)active=j})
 all('.cuts button').forEach((btn,j)=>btn.classList.toggle('on',j===active))
}
movies.forEach(([,name,q],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<b><i>0'+(i+1)+'</i>'+name+'</b><small>'+q+'</small>'
 btn.onclick=()=>choose(i)
 $('.choices').append(btn)
})
function playSelected(){
 $('#intro').hidden=true;$('#watch').hidden=true
 player.controls=true
 player.play().catch(()=>{$('#watch').hidden=false})
}
$('#watch').onclick=playSelected
player.ontimeupdate=sync
player.onended=()=>choose(selected)
choose(0)
function showFilm(i){
 choose(i)
 $('#films').scrollIntoView()
 playSelected()
}
$('#film').onclick=()=>showFilm(0)
$('#quote').onclick=()=>showFilm(3)
modal.addEventListener('toggle',()=>{if(modal.open)player.pause()})
