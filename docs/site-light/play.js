const $=s=>document.querySelector(s),v=$('#feature'),clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const labels=clips.map((c,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b><i>'+c.code+'</i>'+c.title+'</b><small>'+c.first+'，'+c.last+'</small>'
 b.onclick=()=>select(i,true)
 $('.choices').append(b)
 return b
})
let current
function play(t=0){
 $('#intro').hidden=$('#watch').hidden=true;v.controls=true;v.currentTime=t;v.play().catch(()=>{$('#watch').hidden=false})
}
function select(i,hash=false){
 current=clips[i];const c=current
 if(hash)history.replaceState(null,'','#'+c.code.toLowerCase())
 labels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 v.pause();v.src=c.src;v.poster=c.poster;v.controls=false;v.setAttribute('aria-label',c.title)
 $('#intro').hidden=$('#watch').hidden=false
 $('#intro').innerHTML='<img class="shot" src="'+c.poster+'" alt=""><div class="copy">'+c.title+'　/　'+clock(c.duration)+'<strong>'+c.first+'<br><b>'+c.last+'</b></strong></div>'
 $('#desc').textContent=c.code+'　·　'+c.title+'　/　'+clock(c.duration)
 $('.cuts').replaceChildren()
 c.steps.forEach(([time,title])=>{let b=document.createElement('button');b.innerHTML='<small>'+clock(time)+'</small>'+title;b.onclick=()=>play(time);$('.cuts').append(b)})
 sync()
}
function sync(){let idx=0;current.steps.forEach(([s],i)=>{if(s<=v.currentTime)idx=i});[...$('.cuts').children].forEach((b,i)=>b.classList.toggle('on',i===idx))}
v.ontimeupdate=sync;v.onended=()=>select(clips.indexOf(current))
$('#watch').onclick=$('#intro').onclick=()=>play()
$('#go').onclick=()=>{select(0,true);$('#cases').scrollIntoView();play()}
function jump(){const idx=clips.findIndex(c=>'#'+c.code.toLowerCase()===location.hash);if(idx!==-1){select(idx);requestAnimationFrame(()=>$('#cases').scrollIntoView({behavior:'instant'}))}}
select(0);jump();window.onhashchange=jump
