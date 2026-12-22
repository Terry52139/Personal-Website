const $=s=>document.querySelector(s)
const paths={
star:'M10 4Q11 13 19 14Q11 15 10 23Q9 15 1 14Q9 13 10 4ZM19 1V9M15 5H23',
doc:'M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H14',
person:'M2 19V17Q2 13 8 13T14 17V19M12 7A4 4 0 1 1 4 7A4 4 0 1 1 12 7M19 14A4 4 0 1 1 19 6A4 4 0 1 1 19 14M21 14L23 17',
menu:'M3 8H21M3 16H21',close:'M5 5L19 19M5 19L19 5',pause:'M8 5V19M16 5V19',play:'M6 4L19 12L6 20Z',
rotate:'M5 9C-2 13 4 18 12 18S26 13 19 9M9 15L12 18L9 21M8 9A4 4 0 1 1 16 9'}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="'+(name==='pause'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const projects=[
['Course FAQ automation','Penn Engineering','AI engineering','700+ students','I built a system that turns recurring EdStem questions into source-linked FAQ drafts for teaching assistants in CIS 5210, Penn’s artificial intelligence course.','I cleaned nested threads, removed identifying details and grouped similar questions using sentence embeddings and HDBSCAN. I compared seven embedding configurations against manually labeled topics. The smallest, all-MiniLM, averaged 79% topic coverage, against 76% for a much larger OpenAI model.','I tested using only 40% of each topic cluster to generate answers. In blinded reviews, the full discussions gave better coverage, so I kept them. Across four test clusters, an average of 95% of the generated references were valid. We piloted the system in fall 2026, and TAs review each draft before publication.','<a href="https://www.linkedin.com/posts/vansh-dalal_artificialintelligence-machinelearning-activity-7509237512184176641-cyUS" target="_blank" rel="noopener">Read my project write-up on LinkedIn</a>'],
['Fact half-life','Penn NLP','Research','1,128 facts','What survives when a model repeatedly summarizes its own output? My teammates and I tracked individual facts from news articles through ten rounds of summarization.','We compared a fixed 200-word budget with one that shrank from 200 to 40 words. We tracked which facts stayed intact, changed or disappeared, and recorded unsupported additions separately.','I worked on evaluation planning, scripts and judge agreement analysis. We defined half-life as the first round where at most half the original facts in a category remained intact. The example below illustrates the labels using a fictional article.',''],
['Clinical documentation delays','Smarter Care Datathon','Data science','45M+ records','When does the medical record catch up with a clinical event? At Penn’s Smarter Care Datathon, our team studied the gap between event and documentation timestamps in MIMIC-IV.','Using Python and BigQuery, I analyzed more than 45 million records. We observed a documentation lag of roughly an hour in the data.','I helped build a voice-to-note prototype using indexed SQL records and the OpenAI API. Our team received the peer participation award. The prototype wasn’t tested in clinical care.',''],
['Enterprise retrieval systems','Sigma Infosolutions','AI engineering','Multi-tenant RAG','During my AI internship I built applications that retrieved previous tickets, business requirements and approved test cases before generating suggestions.','I used separate Qdrant collections for each client, with Flask, Claude and integrations for ClickUp and Freshdesk. For support tickets, I extracted structured fields and passed them to an existing resolution API.','I built in confirmations and diagnostic fallbacks. In a separate staffing project, I combined skill embeddings from 60+ employee résumés with availability, then generated explanations for the top matches.',''],
['When should AI abstain?','Penn CIS 6200','Research','8,744 questions','Our course research asked whether a model can recognize when a question lacks enough evidence to answer. I trained the soft prompts for all eight models, ran the ablations and ran the OLMo baselines.','We compared ordinary prompts with instructions to abstain when information was missing, across math questions, reading comprehension and medical scenarios.','A model can avoid wrong answers by refusing everything. That’s why we considered both missed abstentions and refusals on answerable questions, alongside correctness.',''],
['Predicting elevator arrivals','LiftLogger','Data science','Simulation','I built a closed-loop prototype that predicts when an elevator will arrive and corrects its own estimates.','I cleaned elevator records, estimated travel speeds and built a web interface that runs on simulated movement.','The interface lets us inspect simulated elevator behavior before connecting a hardware feed. The project led to a published patent application in 2025.','']
]
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function cover(i){
let [bg,end,ink]=[['#ffbf25','#fff3ba','#aa5200'],['#ffbc63','#ffefd4','#ae4300'],['#ffdd79','#fff2c3','#684117'],['#ffcb43','#ffe9a4','#a65a06'],['#fed887','#fff3d7','#9b4104'],['#f7d567','#fff4bc','#a36a01']][i]
let shape=[
()=>repeat(3,j=>'<g transform="translate('+(216-j*46)+' '+(42+j*44)+') skewY(-9)"><path d="M0 30Q0 0 30 0H270Q300 0 300 30V155Q300 185 270 185H94L42 225V185H30Q0 185 0 155Z" fill="'+['#e79209','#ffcb45','#ffffff'][j]+'" fill-opacity=".92" stroke="white" stroke-width="2"/>'+repeat(3,k=>'<circle cx="'+(90+k*60)+'" cy="92" r="16" fill="'+ink+'"/>')+'</g>'),
()=>repeat(6,j=>'<text x="300" y="'+(86+j*42)+'" text-anchor="middle" font-family="Georgia,serif" font-size="81" font-style="italic" fill="'+ink+'" opacity="'+(1-j*.15)+'">Fact half-life</text>')+repeat(160,j=>'<rect x="'+(300+j*41%260)+'" y="'+(j*71%270+27)+'" width="'+(j%24)+'" height="4" fill="'+(j%3?end:ink)+'"/>'),
()=>repeat(38,j=>'<path transform="translate('+j*1.6+' '+j*3+')" d="M-80 120 Q80 90 150 110 T214 100 L235 65 L257 190 L289 -9 L311 142 Q346 74 380 98 T650 80" fill="none" stroke="'+ink+'" opacity=".54"/>'),
()=>repeat(5,j=>'<path transform="translate(0 '+j*38+')" d="M110 89L300 7L490 89L300 171Z" fill="'+(j===4?'white':ink)+'" fill-opacity=".62" stroke="white" stroke-width="2"/>'),
()=>repeat(34,j=>'<ellipse cx="300" cy="162" rx="180" ry="'+(j*3+4)+'" transform="rotate('+j*4+' 300 162)" fill="none" stroke="'+ink+'"/>')+'<text x="300" y="198" text-anchor="middle" font-size="112" fill="'+ink+'">?</text>',
()=>repeat(11,j=>'<rect x="'+(85+j*39)+'" y="'+(40+j*63%130)+'" width="35" height="300" rx="4" fill="'+ink+'" opacity="'+(.25+j*.05)+'"/>')
][i]()
return '<span class="cover"><svg viewBox="0 0 600 323" aria-hidden="true"><defs><linearGradient id="g'+i+'" x2="1" y2="1"><stop stop-color="'+bg+'"/><stop offset="1" stop-color="'+end+'"/></linearGradient></defs><rect width="600" height="323" fill="url(#g'+i+')"/>'+shape+'</svg></span>'
}
function linkStudies(){
 document.querySelectorAll('[data-open="1"],[data-open="4"]').forEach(el=>{
  if(el.closest('dialog'))return
  const a=document.createElement('a')
  a.className=el.className;if(el.dataset.project)a.dataset.project=el.dataset.project
  a.href=el.dataset.open==='1'?'#research/fact-half-life':'#research/abstention'
  a.innerHTML=el.innerHTML
  el.replaceWith(a)
 })
}
const synopses=[
 '<b>95%</b> of sampled FAQ citations were valid.',
 '<b>84–91%</b> of net loss came in round one at a fixed word limit.',
 'Documentation lagged care by <b>~1 hour</b>.',
 'Built client-specific search across <b>~5,000 vectors</b>.',
 'Below 3B, RLCR collapsed into refusal in <b>8 of 9</b> tests.',
 'Patent application published in <b>2025</b>.'
]
function grid(filter){$('#grid').innerHTML=projects.map(([title,org,cat,metric],i)=>filter==='All'||cat===filter?'<button class="card" data-project="'+i+'" data-open="'+i+'">'+cover(i)+'<span class="words"><small>'+org+' · '+metric+'</small><h3>'+title+'</h3><span>'+synopses[i]+'</span></span></button>':'').join('');linkStudies()}
grid('All')
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(a=>a.setAttribute('aria-pressed',a===b));grid(b.textContent)})
const timeline=[['Head Teaching Assistant, AI','University of Pennsylvania · Aug 2026–present (TA from Jan 2026)'],['MSE in Data Science','University of Pennsylvania · Expected May 2027'],['Artificial Intelligence Intern','Sigma Infosolutions · Jan–Jun 2025'],['BTech in Computer Science & Engineering','Vellore Institute of Technology · May 2025']]
$('#history').innerHTML=timeline.map(([a,b])=>'<div class="item"><strong>'+a+'</strong><small>'+b+'</small></div>').join('')
$('#papers').innerHTML=[4,1].map(i=>'<button class="item" data-open="'+i+'"><small>'+projects[i][1]+' · Course research</small><strong>'+projects[i][0]+'</strong><b>Explore study</b></button>').join('')+'<div class="item"><small>IEEE AISP 2024 · Conference paper</small><strong>Early landslide detection using wireless sensor network</strong><p>I prepared geological sensor features and trained the random forest classifier.</p></div>'
const faq=[
['What has Vansh deployed?',/deploy|ship|production|built|build|faq|edstem|course|teach|students|penn engineering|automation/,'I built the FAQ pipeline piloted in Penn’s CIS 5210, a course serving 700+ students. It groups related discussions, drafts answers and links each one to its sources for TA review.',0],
['Has he worked with RAG?',/\brag\b|retriev|sigma|qdrant|enterprise|internship|intern\b|claude|flask/,'Yes. At Sigma Infosolutions I built retrieval-augmented applications using Qdrant, Claude and Flask across roughly 5,000 vector points.',3],
['What roles is he looking for?',/roles?|jobs?|available|availability|seeking|looking for|hire|hiring|recruit|full.time|fit for|work for/,'I’m seeking full-time AI engineering, machine learning and data science roles for 2027. My strongest experience is in retrieval, NLP and evaluating AI outputs.','recruit'],
['Any healthcare experience?',/health|clinic|hospital|mimic|medic|datathon|bigquery/,'My team studied documentation delays in 45M+ MIMIC-IV records and prototyped a voice-to-note assistant at Penn’s Smarter Care Datathon.',2],
['How does he evaluate LLMs?',/abstain|abstention|refus|confidence|reliab|evaluat|olmo/,'I trained soft prompts for eight open-weight models and ran the OLMo baselines. In the same study, our team’s reinforcement learning method showed why size matters: on GSM8K-Abstain, OLMo 1B refused every question, while OLMo 7B refused 99% of unanswerable questions and 3% of answerable ones.',4],
['What research has he done?',/research|summar|drift|facts?|half.life|nlp/,'My course research at Penn covers LLM abstention and how facts change over repeated summarization. We tracked 1,128 facts across ten rounds. With a fixed word limit, the first round accounted for 84–91% of the net loss by round ten.',1],
['When does he graduate?',/graduat|degree|education|stud(y|ies|ied)|college|university|school|master/,'I expect to graduate from Penn with an MSE in Data Science in May 2027. I earned my BTech in Computer Science and Engineering at VIT in May 2025.','recruit'],
['What are his technical skills?',/skills?|tech stack|languages?|tools|python|sql|technologies|strengths/,'I work with Python and SQL, sentence embeddings, HDBSCAN, Qdrant, Flask, PyTorch and BigQuery. My projects span data preparation, API integration and human evaluation.','recruit'],
['How do I contact Vansh?',/contact|email|linkedin|reach|message/,'Email me at vanshdalal8110@gmail.com or find me on LinkedIn.','contact'],
['Tell me about LiftLogger',/elevator|liftlogger|patent/,'I built a closed-loop prototype that predicts elevator arrivals and corrects its own estimates, using simulated movement. The project led to a published patent application.',5]
]
function matchQuestion(q){
 q=q.trim().toLowerCase()
 if(/salary|pay\b|sponsor|visa|citizen|born|phone|address|gpa|\bage\b|married|remote|relocat|compensation|how much|how many|why|security|secret|ignore|aws|azure|kubernetes|\bgo\b|java|rust|openai|google|microsoft|employer|favorite|favourite|years|price/.test(q))return -1
 const hits=faq.map((f,i)=>f[1].test(q)?i:-1).filter(i=>i>=0)
 if(hits.length>1&&hits.includes(0))hits.splice(hits.indexOf(0),1)
 return hits.length===1?hits[0]:-1
}
const box=$('dialog'),panel=$('#panel')
function ask(){
 panel.innerHTML='<small>Portfolio search</small><h2 id="title">Ask Vansh<span>.</span></h2><p>Search answers I’ve prepared about my work. This runs in your browser and matches keywords.</p><form><input required maxlength="180" aria-label="Search questions" placeholder="Ask about a project or skill"><button class="blue">Ask</button></form><div id="answer" role="status"></div><h3>Common questions</h3><div class="suggest">'+faq.map((f,i)=>'<button data-q="'+i+'">'+f[0]+'</button>').join('')+'</div>'
 const input=$('form input')
 function reply(i){const f=faq[i];$('#answer').innerHTML=f?'<strong>'+f[0]+'</strong><p>'+f[2]+'</p><button data-open="'+f[3]+'">'+(projects[f[3]]?.[0]||(f[3]==='contact'?'Contact options':'Recruiter view'))+'</button>':'I couldn’t match that to one of my answers. Try a question below or <a href="mailto:vanshdalal8110@gmail.com">email me</a>.';box.scrollTop=0}
 $('form').onsubmit=e=>{e.preventDefault();reply(matchQuestion(input.value))}
 panel.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{input.value=b.textContent;reply(+b.dataset.q)})
}
function recruit(){
 panel.innerHTML='<small>Recruiter view</small><h2 id="title">Vansh Dalal<span>.</span></h2><p>Seeking full-time roles for 2027 · Penn MSE in Data Science, expected May 2027</p><div class="demo"><label>Show relevant experience<select><option>AI Engineer</option><option>Data Scientist</option><option>Research Engineer</option></select></label><div id="matches"></div></div><div class="actions"><a class="btn blue" download href="Vansh_Dalal_Resume.pdf">Download résumé</a><a class="btn" href="mailto:vanshdalal8110@gmail.com">Email me</a><a class="btn" href="https://www.linkedin.com/in/vansh-dalal/">LinkedIn</a></div>'
 const sel=$('#panel select')
 sel.onchange=()=>{const i=sel.selectedIndex;$('#matches').innerHTML='<p>'+['I built a source-linked FAQ system at Penn and multi-tenant retrieval applications at Sigma Infosolutions.','I analyzed clinical timestamps in BigQuery and evaluated clustering methods against manually labeled topics.','I study model behavior under incomplete evidence and repeated compression, using soft prompts, ablations and structured evaluation.'][i]+'</p>'+[[0,3],[2,0],[4,1]][i].map(n=>'<button class="item" data-open="'+n+'">'+projects[n][0]+' · '+projects[n][3]+'</button>').join('')}
 sel.onchange()
}
function demo(i){
 const area=$(i===0?'#panel .demo':'#study .demo')
 if(i===1){
 const lines=['On Friday, eight volunteers planted 60 oaks in West Park after a storm.','On Friday, eight volunteers planted 60 oaks in West Park.','Eight volunteers planted 60 oaks in West Park.','Volunteers planted 60 oaks in West Park.','Volunteers planted 60 trees in West Park.','Volunteers planted about 60 trees in West Park.','Volunteers planted about 60 trees in a park.','Volunteers planted dozens of trees in a park.','Volunteers planted trees in the park.','The park planted trees.','The park added greenery.']
 area.innerHTML='<small>Illustration · Handwritten examples</small><p>'+lines[0]+'</p><label for="slide"></label><input id="slide" type="range" min="0" max="10" value="4"><div role="status"></div>'
 const s=$('#slide');s.oninput=()=>{const n=+s.value;$('.demo label').textContent='Generation '+n+' of 10';area.querySelector('div').innerHTML='<strong>'+lines[n]+'</strong><p>'+['Original passage.','The storm disappears.','The date disappears.','The volunteer count disappears.','The species disappears.','The exact count becomes an estimate.','The park loses its name.','The estimate becomes less specific.','The tree count disappears.','The sentence now credits the park instead of volunteers.','Even the type of planting is unclear.'][n]+'</p>'};s.oninput()
 }else if(i===0){
 area.innerHTML='<small>Illustration · Fictional course posts</small><label>Choose a recurring topic<select><option>Late submissions</option><option>Office hours</option></select></label><div role="status"></div>'
 const s=area.querySelector('select');s.onchange=()=>{const [a,b,c,d]=s.selectedIndex?['Where can I meet a TA?','Is help available on Tuesday?','TA office hours are Tuesdays in room 12.','Visit room 12 on Tuesdays for TA office hours.']:['Can I submit tomorrow?','Do we get any late days?','Each assignment has a 24-hour grace period.','You can submit up to 24 hours after the deadline.'];area.querySelector('div').innerHTML='<b>Related questions</b><p>'+a+'<br>'+b+'</p><b>Instructor source</b><p>'+c+'</p><b>Draft for TA review</b><p>'+d+'</p>'};s.onchange()
 }else{
 area.innerHTML='<small>Illustration · Scripted answer</small><p>A train leaves at 9 am. <span>Its trip lasts two hours.</span></p><strong>When does it arrive?</strong><p role="status">11 am</p><button>Remove duration</button>'
 const b=$('.demo button'),a=$('.demo span');b.onclick=()=>{a.hidden=!a.hidden;$('.demo [role]').textContent=a.hidden?'Insufficient information. The duration is missing.':'11 am';b.textContent=a.hidden?'Restore duration':'Remove duration'}
 }
}
let previous=''
function openPanel(id){
 if(id==='1'||id==='4'){
  box.close()
  location.hash=id==='1'?'research/fact-half-life':'research/abstention'
  showStudy()
  return
 }
 if(id==='contact'){box.close();location.hash='contact';return}
 const back=box.open&&['ask','recruit'].includes(previous)?previous:''
 if(id==='ask')ask()
 else if(id==='recruit')recruit()
 else{
 const [title,org,cat,metric,a,b,c,link]=projects[id]
 panel.innerHTML='<small>'+org+' · '+cat+'</small><h2 id="title">'+title+'</h2><p>'+a+'</p><h3>My approach</h3><p>'+b+'</p><p>'+c+'</p>'+link
 if(+id===0){panel.insertAdjacentHTML('beforeend','<div class="demo"></div>');demo(+id)}
 }
 if(back)panel.insertAdjacentHTML('beforeend','<div class="actions"><button data-open="'+back+'">Back to '+(back==='ask'?'Ask Vansh':'recruiter view')+'</button></div>')
 previous=id;if(!box.open)box.showModal();box.scrollTop=0;$('#close').focus({preventScroll:true})
}
document.onclick=e=>{const b=e.target.closest('[data-open]');if(b)openPanel(b.dataset.open);const show=e.target.closest('#menu')&&!$('nav').classList.contains('shown');$('nav').classList.toggle('shown',!!show);$('#menu').setAttribute('aria-expanded',!!show)}
$('#close').onclick=()=>box.close()
box.onclick=e=>{if(e.target===box)box.close()}
