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
['Course FAQ automation','Penn Engineering','AI engineering','700+ students','I built and piloted an LLM pipeline to generate FAQs from recurring EdStem questions for CIS 5210, the AI course at Penn. Each draft includes links to the source discussions and is reviewed by a TA.','I preprocessed and anonymized the forum data, then used embeddings and HDBSCAN to group related questions. I evaluated seven embedding configurations on hand-labeled topics. All-MiniLM had an average topic coverage of 79%, compared to 76% for OpenAI’s large embedding model.','In a blinded evaluation, head TAs preferred FAQs generated with the full discussions over ones generated from 40% samples. On four test clusters, I manually checked the references and found an average of 95% were valid, compared to 70% for nearest-neighbor search. I documented the pipeline and handed it off to Penn Engineering Online.','<a href="https://www.linkedin.com/posts/vansh-dalal_artificialintelligence-machinelearning-activity-7509237512184176641-cyUS" target="_blank" rel="noopener">My LinkedIn post about the project</a>'],
['Fact Half-Life','Penn · CIS 5300','Research','1,128 facts','We studied what information is lost when an LLM repeatedly summarizes its own previous summary.','We tracked 1,128 facts through ten rounds of summarization across three models, comparing a fixed 200-word limit with a limit that decreased to 40 words.','I worked on the evaluation pipeline, fact-level analysis and human agreement with the LLM judge.',''],
['Clinical documentation delays','Smarter Care Datathon','Data science','45M+ records','At Penn’s Smarter Care Datathon, our team analyzed the difference between when a clinical event occurred and when it was documented in MIMIC-IV.','Using Python and BigQuery, I analyzed over 45 million records. We found a gap of about one hour between clinical activity and its documentation.','I also helped build a voice-to-clinical-note prototype using OpenAI APIs and indexed SQL patient records. Our team received the Peer Participation Award. This was a datathon prototype, not a clinically validated tool.',''],
['Enterprise retrieval systems','Sigma Infosolutions','AI engineering','~5,000 vectors','During my internship at Sigma Infosolutions, I built multi-tenant RAG applications for customer support and QA.','I used Qdrant, Flask and Claude to retrieve relevant tickets, requirements and test cases while keeping each client’s data separate. I also integrated ClickUp and Freshdesk.','For support tickets, I extracted the parameters needed by an existing resolution API and added confirmation and diagnostic steps. I also built a staffing recommender using 60+ employee resumes, embeddings and top-K ranking.',''],
['Know, Then Say No','Penn · CIS 6200','Research','8,744 questions','We evaluated whether small language models can learn to abstain when they are given questions without enough information to answer.','We compared eight methods across three datasets and eight open-weight models.','I trained soft prompts for all eight models, ran ablations and evaluated OLMo baselines.',''],
['Elevator arrival-time prediction','LiftLogger','Data science','Patent application','I worked on a prototype to predict elevator arrival times and update its estimates based on new observations.','I processed elevator records, estimated travel speeds and built a tracking interface using simulated data.','The project led to a published Indian patent application (202541103110) in 2025, currently under examination.','<a href="https://github.com/Terry52139/LiftLogger/tree/main" target="_blank" rel="noopener">Project repository</a> · <a href="https://terry52139.github.io/LiftLogger" target="_blank" rel="noopener">Prototype website</a>']
]
function miniBar(label,value,secondary=false){
 return '<div class="mini-bar"><span>'+label+'</span><div class="mini-track"><div class="'+(secondary?'muted':'')+'" style="width:'+value+'%"></div></div><b>'+value+'%</b></div>'
}
function cover(i){
 const visual=[
 '<div class="metric"><strong>95%</strong><span>valid source citations</span></div>'+miniBar('FAQ pipeline',95)+miniBar('Nearest neighbor',70,true)+'<small>Hand-checked citations across four clusters</small>',
 '<div class="mini-heading">Facts retained after 10 rounds</div>'+miniBar('200 words',60.5)+miniBar('40 words',19.9,true)+'<small>GPT-4.1 mini · word limits</small>',
 '<div class="lag"><span>Clinical event</span><div><b>~1 hour</b><span class="lag-line"></span></div><span>Record entry</span></div><small>Observed gap in MIMIC-IV records</small>',
 '<div class="metric"><strong>~5,000</strong><span>vectors across client collections</span></div><div class="mini-flow"><span>Tickets</span><span>Requirements</span><span>Test cases</span></div><small>Qdrant · Flask · Claude</small>',
 '<div class="mini-heading">False abstention on GSM8K</div>'+miniBar('OLMo 1B',100)+miniBar('OLMo 7B',3,true)+'<small>RLCR · answerable math questions</small>',
 '<div class="metric"><strong>2025</strong><span>Patent application published</span></div><div class="mini-flow"><span>Estimate</span><span>Observe</span><span>Update</span></div><small>Simulation-based predictor</small>'
 ][i]
 return '<div class="cover project-visual">'+visual+'</div>'
}
function linkStudies(){
 document.querySelectorAll('[data-open="1"],[data-open="4"]').forEach(el=>{
  if(el.closest('dialog'))return
  const a=document.createElement('a')
  a.className=el.className;if(el.hasAttribute('aria-label'))a.setAttribute('aria-label',el.getAttribute('aria-label'));if(el.dataset.project)a.dataset.project=el.dataset.project
  a.href=el.dataset.open==='1'?'#research/fact-half-life':'#research/abstention'
  a.innerHTML=el.innerHTML
  el.replaceWith(a)
 })
}
const synopses=[
 'Automating FAQ creation from course discussions, with citations and TA review.',
 'Measuring how factual information changes over ten rounds of summarization.',
 'Analyzing 45M+ clinical records and building a voice-to-note prototype.',
 'RAG applications for support and QA, plus a staffing recommender.',
 'Comparing prompting and training methods for abstention across eight small LLMs.',
 'A closed-loop elevator arrival-time predictor using simulated data.'
]
function grid(filter){$('#grid').innerHTML=projects.map(([title,org,cat,metric],i)=>filter==='All'||cat===filter?'<button class="card" aria-label="View project: '+title+'" data-project="'+i+'" data-open="'+i+'">'+cover(i)+'<span class="words"><small>'+org+' · '+cat+'</small><h3>'+title+'</h3><span>'+synopses[i]+'</span><span class="project-link">'+(i===1||i===4?'Read study':'View project')+'</span></span></button>':'').join('');linkStudies()}
grid('All')
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(a=>a.setAttribute('aria-pressed',a===b));grid(b.textContent)})
const timeline=[['Head Teaching Assistant, AI','University of Pennsylvania · Aug 2026–present (TA from Jan 2026)'],['MSE in Data Science','University of Pennsylvania · Expected May 2027'],['Artificial Intelligence Intern','Sigma Infosolutions · Jan–Jun 2025'],['BTech in Computer Science & Engineering','Vellore Institute of Technology · May 2025']]
$('#history').innerHTML=timeline.map(([a,b])=>'<div class="item"><strong>'+a+'</strong><small>'+b+'</small></div>').join('')
$('#papers').innerHTML=[4,1].map(i=>'<button class="item" data-open="'+i+'"><small>'+projects[i][1]+' · Course research</small><strong>'+projects[i][0]+'</strong><b>Read study</b></button>').join('')+'<div class="item"><small>IEEE AISP 2024 · Conference paper</small><strong>Early landslide detection using wireless sensor network</strong><p>I prepared geological sensor features and trained the random forest classifier.</p></div>'
const faq=[
['What have you built?',/deploy|ship|production|built|build|faq|edstem|course|teach|students|penn engineering|automation/,'I built the FAQ pipeline piloted in Penn’s CIS 5210, a course serving 700+ students. It groups related discussions, drafts answers and links each one to its sources for TA review.',0],
['Have you worked with RAG?',/\brag\b|retriev|sigma|qdrant|enterprise|internship|intern\b|claude|flask/,'Yes. At Sigma Infosolutions I built retrieval-augmented applications using Qdrant, Claude and Flask across roughly 5,000 vector points.',3],
['What roles are you looking for?',/roles?|jobs?|available|availability|seeking|looking for|hire|hiring|recruit|full.time|fit for|work for/,'I’m seeking full-time AI engineering, machine learning and data science roles for 2027. My strongest experience is in retrieval, NLP and evaluating AI outputs.','recruit'],
['Any healthcare experience?',/health|clinic|hospital|mimic|medic|datathon|bigquery/,'My team studied documentation delays in 45M+ MIMIC-IV records and prototyped a voice-to-note assistant at Penn’s Smarter Care Datathon.',2],
['How do you evaluate LLMs?',/abstain|abstention|refus|confidence|reliab|evaluat|olmo/,'I trained soft prompts for eight open-weight models and ran the OLMo baselines. In the same study, our team’s reinforcement learning method showed why size matters: on GSM8K-Abstain, OLMo 1B refused every question, while OLMo 7B refused 99% of unanswerable questions and 3% of answerable ones.',4],
['What research have you done?',/research|summar|drift|facts?|half.life|nlp/,'My course research at Penn covers LLM abstention and how facts change over repeated summarization. We tracked 1,128 facts across ten rounds. With a fixed word limit, the first round accounted for 84–91% of the net loss by round ten.',1],
['When do you graduate?',/graduat|degree|education|stud(y|ies|ied)|college|university|school|master/,'I expect to graduate from Penn with an MSE in Data Science in May 2027. I earned my BTech in Computer Science and Engineering at VIT in May 2025.','recruit'],
['What are your technical skills?',/skills?|tech stack|languages?|tools|python|sql|technologies|strengths/,'I work with Python and SQL, sentence embeddings, HDBSCAN, Qdrant, Flask, PyTorch and BigQuery. My projects span data preparation, API integration and human evaluation.','recruit'],
['How can I contact you?',/contact|email|linkedin|reach|message/,'Email me at vanshdalal8110@gmail.com or find me on LinkedIn.','contact'],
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
 panel.innerHTML='<small>Portfolio search</small><h2 id="title">Ask Vansh<span>.</span></h2><p>Choose a question below or search my prewritten answers about my projects and experience.</p><form><input required maxlength="180" aria-label="Search questions" placeholder="Ask about a project or skill"><button class="blue">Ask</button></form><div id="answer" role="status"></div><h3>Common questions</h3><div class="suggest">'+faq.map((f,i)=>'<button data-q="'+i+'">'+f[0]+'</button>').join('')+'</div>'
 const input=$('form input')
 function reply(i){const f=faq[i];$('#answer').innerHTML=f?'<strong>'+f[0]+'</strong><p>'+f[2]+'</p><button data-open="'+f[3]+'">'+(projects[f[3]]?.[0]||(f[3]==='contact'?'Contact options':'Recruiter view'))+'</button>':'I couldn’t match that to one of my answers. Try a question below or <a href="mailto:vanshdalal8110@gmail.com">email me</a>.';box.scrollTop=0}
 $('form').onsubmit=e=>{e.preventDefault();reply(matchQuestion(input.value))}
 panel.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{input.value=b.textContent;reply(+b.dataset.q)})
}
function recruit(){
 panel.innerHTML='<small>Recruiter view</small><h2 id="title">Vansh Dalal<span>.</span></h2><p>Seeking full-time roles for 2027 · Penn MSE in Data Science, expected May 2027</p><div class="demo"><label>Show relevant experience<select><option>AI Engineer</option><option>Data Scientist</option><option>Research Engineer</option></select></label><div id="matches"></div></div><div class="actions"><a class="btn blue" download href="Vansh_Dalal_Resume.pdf">Download resume</a><a class="btn" href="mailto:vanshdalal8110@gmail.com">Email me</a><a class="btn" href="https://www.linkedin.com/in/vansh-dalal/">LinkedIn</a></div>'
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
  return
 }
 if(id==='contact'){box.close();location.hash='contact';return}
 const back=box.open&&['ask','recruit'].includes(previous)?previous:''
 if(id==='ask')ask()
 else if(id==='recruit')recruit()
 else{
 const [title,org,cat,metric,a,b,c,link]=projects[id]
 panel.innerHTML='<small>'+org+' · '+cat+'</small><h2 id="title">'+title+'</h2><p>'+a+'</p><h3>How I worked on it</h3><p>'+b+'</p><p>'+c+'</p>'+link
 if(+id===0){panel.insertAdjacentHTML('beforeend','<div class="demo"></div>');demo(+id)}
 }
 if(back)panel.insertAdjacentHTML('beforeend','<div class="actions"><button data-open="'+back+'">Back to '+(back==='ask'?'Ask Vansh':'recruiter view')+'</button></div>')
 previous=id;if(!box.open)box.showModal();box.scrollTop=0;$('#close').focus({preventScroll:true})
}
document.onclick=e=>{const b=e.target.closest('[data-open]');if(b)openPanel(b.dataset.open);const show=e.target.closest('#menu')&&!$('nav').classList.contains('shown');$('nav').classList.toggle('shown',!!show);$('#menu').setAttribute('aria-expanded',!!show)}
$('#close').onclick=()=>box.close()
box.onclick=e=>{if(e.target===box)box.close()}
