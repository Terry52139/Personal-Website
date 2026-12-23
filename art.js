(()=>{
const visual=$('#visual'),plate=$('.plate'),canvas=$('canvas'),ctx=canvas.getContext('2d'),labels=$('#labels'),rail=$('#rail'),stops=$('#stops'),change=$('#change')
const small=matchMedia('(max-width:850px)'),motion=matchMedia('(prefers-reduced-motion:reduce)')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
let seed=19
const rng=()=> (seed=seed*16807%2147483647)/2147483647
const {sin,cos,PI}=Math
const colors=['#ffb300','#f78700','#ffd027','#8c4a0b']
const samples=Array.from({length:3600},(_,i)=>{
 const a=rng()*2*PI,r=Math.min(2.7,Math.sqrt(-2*Math.log(rng())))
 return {g:i%4,u:r*cos(a),v:r*sin(a),s:.65+1.95*rng()**2,p:rng(),t:rng(),h:rng(),l:rng()}
})
const groups=[[182,141,54,29,-.38,'Deadlines',106,44],[426,171,47,35,.6,'Grading',476,66],[346,338,57,29,-.27,'Office hours',450,414],[116,301,29,24,.55,'Exams',94,391]]
let current='',mixed=false,mode='',scene=null,frame=0,hold=''
function text(x,y,t,size=17,anchor='middle',color='#32291d'){
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="font-size:'+size+'px" fill="'+color+'">'+t+'</text>'
}
const line=(x,y,a,b)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#9f7731" stroke-width="1.4" stroke-dasharray="4 4"/>'
function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#2a210f" stroke="white" stroke-width="2.5"/>'}
function tag(x,y,name){
 let w=name.length*9+36
 return '<rect x="'+(x-w/2)+'" y="'+(y-18)+'" rx="18" width="'+w+'" height="36" fill="#fffef9" stroke="#d8cdb7"/>'+text(x,y+6,name,17)
}
function cluster(){
 const heads=groups.map(([x,y,w,h,a,label,lx,ly])=>line(x,y,lx,ly)+dot(x,y)+tag(lx,ly,label)).join('')
 return [mixed?'Ungrouped questions':'Question clusters','Penn FAQ · Illustrative topic map',mixed?'Group by topic':'Mix questions',mixed?'':heads,
 d=>{
 const [x,y,w,h,a]=groups[d.g],u=d.u*w,v=(d.v+.27*(d.u*d.u-1))*h
 return mixed?[300+d.u*88+d.p*70-35,225+d.v*58+d.t*44-22,d.g]:
 [x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),d.g]
 }]
}
function bars(title,note,rows){
 const gap=374/rows.length
 const heads=rows.map(([label,v],j)=>text(55,62+j*gap,label,19,'start')+text(546,62+j*gap,v+'%',21,'end')+'<rect x="55" y="'+(80+j*gap)+'" width="490" height="42" rx="5" fill="#dfad45" fill-opacity=".12"/>').join('')
 return [title,note,'',heads,d=>{
 const j=Math.floor(d.t*rows.length)
 return [55+490*d.p*rows[j][1]/100,80+j*gap+42*d.h,j,rows[j][1]===0?0:1]
 }]
}
function diagram(k){
 if(k==='intro'||k==='work')return cluster()
 if(k==='0'){
 const nodes=[[108,90,'Posts'],[403,167,'Topics'],[172,296,'FAQ drafts'],[471,375,'TA review']]
 return ['From posts to FAQs','CIS 5210 · Human review before publishing','',nodes.slice(1).map(([x,y],i)=>line(nodes[i][0],nodes[i][1],x,y)).join('')+nodes.map(([x,y,n])=>tag(x,y,n)).join(''),d=>[nodes[d.g][0]+d.u*(50-d.g*8),nodes[d.g][1]+d.v*(32-d.g*5),d.g]]
 }
 if(k==='1')return bars('Fact retention','GPT-4.1 mini · CIS 5300, Table 1',[['First summary',64.2],['Round 10 · 200-word limit',60.5],['Round 10 · 40-word limit',19.9]])
 if(k==='2')return ['Clinical documentation lag','MIMIC-IV · Approximate observed delay','',text(300,60,'About one hour',28)+line(195,108,400,108)+dot(195,108)+dot(400,108)+text(178,384,'Clinical event',19)+text(411,384,'Record entry',19),d=>{
 const x=d.g%2?400:195,a=d.u*60;return [x+a,335-180*Math.exp(-a*a/5400)*d.t,d.g%2?1:2]
 }]
 if(k==='3')return ['Semantic retrieval','Sigma · Illustrative nearest matches','',tag(193,62,'Ticket history')+tag(441,383,'Top matches')+line(360,220,441,360)+dot(360,220),d=>{
 const hot=d.p<.14
 return hot?[360+28*d.u,220+28*d.v,1]:[278+96*d.u,219+61*d.v,3,.24]
 }]
 if(k==='4')return bars('Refusal on answerable math questions','RLCR · CIS 6200, Table 7',[['OLMo 1B',100],['OLMo 7B',3]])
 if(k==='5')return ['Elevator tracking','LiftLogger · Simulated route','',repeat(5,j=>text(84,90+j*70,'L'+(5-j),18)+line(122,84+j*70,545,84+j*70)),d=>{
 const a=d.p*4,n=Math.floor(a),t=a-n,levels=[3,1,4,2,0];return [133+97*a+3*d.u,84+70*(levels[n]+(levels[n+1]-levels[n])*(.5-.5*cos(PI*t)))+4*d.v,n]
 }]
 if(k==='about'){
 const nodes=[[116,356,'Mumbai · 2023'],[302,221,'Ahmedabad · 2025'],[468,96,'Philadelphia · 2026']]
 return ['From web development to AI','Internships and teaching','',line(116,356,302,221)+line(302,221,468,96)+nodes.map(([x,y,n])=>tag(x,y,n)).join(''),d=>{let j=Math.floor(d.p*3);return [nodes[j][0]+36*d.u,nodes[j][1]+30*d.v,j] }]
 }
 if(k==='research')return bars('Abstention on MediQ','Models ≥3B · CIS 6200, Table 1',[['Persona · recall',97],['Persona · false abstention',76],['Soft prompt · recall',96],['Soft prompt · false abstention',6]])
 return ['Vansh Dalal','AI engineering · Data science','',text(300,401,'vanshdalal8110@gmail.com',21),d=>{
 const edges=[[80,112,520,112],[80,112,80,338],[80,338,520,338],[520,338,520,112],[80,112,300,256],[300,256,520,112],[80,338,229,210],[520,338,371,210]]
 const [x,y,a,b]=edges[Math.floor(d.t*8)]
 return [x+(a-x)*d.p+d.u*6,y+(b-y)*d.p+d.v*6,d.g]
 }]
}
function draw(){
 if(!scene||!canvas.width)return
 const k=canvas.width/600
 ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,600,460)
 for(let i=0;i<samples.length;i++){
 const d=samples[i], [x,y,g,opacity=1]=scene[i]
 ctx.globalAlpha=opacity*(.42+.58*d.l)
 ctx.fillStyle=colors[g];ctx.beginPath();ctx.arc(x,y,d.s,0,2*PI);ctx.fill()
 }
}
function render(key,force=false){
 if(current===key&&!force)return
 current=key
 const [name,note,action,overlay,fn]=diagram(key)
 $('#figName').textContent=name;$('#figNote').textContent=note
 change.hidden=!action;change.textContent=action
 labels.innerHTML=overlay;labels.setAttribute('aria-label',name+'. '+note+'. '+Array.from(labels.querySelectorAll('text'),e=>e.textContent).join(', '))
 const start=performance.now(),from=scene,to=samples.map(fn)
 cancelAnimationFrame(frame)
 function tick(now){
 const f=motion.matches||!from?1:Math.min(1,Math.max(0,(now-start)/590)),t=f*f*(3-2*f)
 labels.style.opacity=Math.min(1,Math.max(0,(t-.35)*1.6))
 scene=f===1?to:from.map(([x,y,g,o=1],i)=>{
 const [a,b,h,v=1]=to[i];return [x+(a-x)*t,y+(b-y)*t,t>.5?h:g,o+(v-o)*t]
 })
 draw();if(f<1)frame=requestAnimationFrame(tick)
 }
 tick(start)
}
change.onclick=()=>{mixed=!mixed;render(current,true)}
const mainStops=[['home','Intro'],['work','Work'],['about','About'],['research','Research'],['contact','Contact']]
function navigation(isStudy){
 let parts=mainStops
 if(isStudy){
 const sections=Array.from(document.querySelectorAll('#study section'))
 parts=[['study','Study'],...sections.map((s,i)=>{s.id='part'+i;return [s.id,['Results','Method','Analysis','Limits'][i]]})]
 }
 stops.innerHTML=parts.map(([id,label])=>isStudy?'<a href="'+location.hash+'" data-point="'+id+'"><span>'+label+'</span></a>':'<a href="#'+id+'"><span>'+label+'</span></a>').join('')
 if(isStudy)stops.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.point).scrollIntoView()})
}
function progress(){
 if(!$('#study'))return
 const studyMode=!$('#study').hidden
 const next=studyMode?location.hash:'home'
 if(next!==mode){mode=next;navigation(studyMode)}
 const top=window.scrollY,h=innerHeight,limit=document.documentElement.scrollHeight-h
 const items=Array.from(stops.children)
 const compact=small.matches&&!studyMode
 const scrollPadding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||20
 const anchors=items.map((a,i)=>i===0?0:i===items.length-1?limit:
 Math.min(limit,top+document.getElementById(a.dataset.point||a.hash.slice(1)).getBoundingClientRect().top-scrollPadding))
 let j=0
 while(j<items.length-1&&top>=anchors[j+1]-1)j++
 const frac=j===items.length-1?1:(j+Math.max(0,Math.min(1,(top-anchors[j])/Math.max(1,anchors[j+1]-anchors[j]))))/(items.length-1)
 rail.style.setProperty('--pct',frac*100+'%')
 rail.style.setProperty('--turn',frac*720+'deg')
 items.forEach((a,i)=>{a.classList.toggle('past',i<=j);if(i===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 if(studyMode)return
 const mobile=compact&&top>=anchors[1]-2
 if(mobile!==visual.classList.contains('compact')){
  if(mobile)visual.style.height=visual.offsetHeight+'px'
  else visual.style.height=''
  visual.classList.toggle('compact',mobile)
 }
 const lift=Math.min(0,(top-86)*.5)
 plate.style.setProperty('--lift',lift+'px')
 let key='intro'
 const focus=h*.46
 for(const [id] of mainStops.slice(1))if($('#'+id).getBoundingClientRect().top<focus)key=id
 const cards=Array.from(document.querySelectorAll('#grid .card'))
 if(key==='work'){
 let currentCard=cards.find(el=>el.getBoundingClientRect().bottom>focus)||cards.at(-1)
 if(currentCard&&currentCard.getBoundingClientRect().top<h*.69)key=currentCard.dataset.project
 if(hold&&cards.some(el=>el.dataset.project===hold))key=hold
 }
 cards.forEach(el=>el.classList.toggle('active',key===el.dataset.project))
 render(key)
 // In the final desktop scene, align the caption divider to the footer divider.
 // Blend into the alignment during the final half viewport of scrolling.
 if(key==='contact'&&!small.matches){
  const caption=plate.querySelector('.caption'),base=$('#contact .base')
  const delta=base.getBoundingClientRect().top-caption.getBoundingClientRect().top
  const blend=Math.max(0,Math.min(1,1-Math.max(0,limit-top)/(h*.5)))
  plate.style.setProperty('--lift',(lift+delta*blend)+'px')
 }
}
function layout(){
 visual.classList.remove('compact');visual.style.height=''
 if(small.matches)$('.hero').after(visual)
 else if(visual.parentNode!==$('.story'))$('.story').append(visual)
 progress()
}
let queue=0
function schedule(){if(!queue)queue=requestAnimationFrame(()=>{queue=0;progress()})}
window.addEventListener('scroll',()=>{hold='';schedule()},{passive:true})
window.addEventListener('resize',layout)
window.addEventListener('hashchange',layout)
new ResizeObserver(()=>{canvas.width=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));canvas.height=Math.round(canvas.width*455/600);draw()}).observe(canvas)
new ResizeObserver(schedule).observe(document.body)
new MutationObserver(()=>{hold='';schedule()}).observe($('#grid'),{childList:true})
for(const evt of ['pointerover','focusin'])$('#grid').addEventListener(evt,e=>{const card=e.target.closest('.card');if(card){hold=card.dataset.project;schedule()}})
for(const evt of ['pointerleave','focusout'])$('#grid').addEventListener(evt,()=>{hold='';schedule()})
window.addEventListener('DOMContentLoaded',layout)
})()
