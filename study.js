const study=document.createElement('main'),homeTitle=document.title
study.id='study'
study.className='wrap'
study.hidden=true
$('#home').after(study)
const models=['Claude Sonnet 5.5','GPT-4.1 mini','Llama 3.1 8B']
const retention=[[79.6,77,26.3,88.7],[64.2,60.5,19.9,90.6],[42.9,32.2,14.5,84.2]]
const half=[
['Causes',7,7,1,0,0,1],['Events',9,8,2,0,0,2],['Names',7,7,1,0,0,1],['Numbers',8,6,1,0,0,1],
['Relations',7,5,1,0,0,1],['Places',7,4,1,0,2,1],['Dates & times',8,3,1,0,5,1],['Quotations',7,4,1,0,0,1]]
const methods=['Baseline','Hard prompt','Zero-shot','Few-shot','Persona','Best-of-N','Soft prompt','RLCR']
const datasets=['GSM8K-Abstain','SQuAD 2.0','MediQ']
const results=[
[91,0,75,63,2,89,15,0,61],[94,0,78,64,2,87,31,2,60],[83,0,68,63,4,82,12,2,55],[90,0,73,60,2,90,11,1,54],
[98,8,73,80,13,77,97,76,12],[93,18,66,73,9,81,63,39,40],[100,22,56,87,17,74,96,6,45],[98,2,83,91,16,75,96,13,51]]
const olmo=[[100,100,0,100,91,0,100,93,0],[99,3,83,92,20,70,97,20,38]]
function selector(id,title,list,index=0){return '<label>'+title+'<select id="'+id+'">'+list.map((v,i)=>'<option '+(i===index?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
function meter(label,value,alt=false,places=0){return '<div class="meter '+(alt?'alt':'')+'"><span>'+label+'</span><div class="track"><div style="width:'+value+'%"></div></div><strong>'+value.toFixed(places)+'%</strong></div>'}
function plotFacts(){
 const i=$('#model').selectedIndex,[start,fixed,shrunk,loss]=retention[i]
 $('#retention').innerHTML='<h3>'+models[i]+' · Original facts retained</h3>'+['First round · 200 words','Final · 200 words','Final · 40 words'].map((v,j)=>meter(v,retention[i][j],j===0,1)).join('')+'<p>With a steady 200-word limit, the first summary accounted for <b>'+loss+'%</b> of the net loss by round ten. Tightening the final limit to 40 words widened the gap between the two endpoints to <b>'+(fixed-shrunk).toFixed(1)+' percentage points.</b></p>'
 $('#half').innerHTML='<h3>'+models[i]+' · First round at or below 50%</h3><div class="matrix"><b>Fact type</b><b>Shrinking</b><b>Fixed</b>'+half.map(row=>'<span>'+row[0]+'</span>'+[row[i+1],row[i+4]].map(v=>'<b style="background:rgba(255,138,70,'+(v?(12-v)/15:.06)+')">'+(v?'R'+v:'>10')+'</b>').join('')).join('')+'</div><small>Darker cells indicate earlier loss. &gt;10 means retention stayed above half throughout the experiment.</small>'
}
function plotMethods(){
 const i=$('#dataset').selectedIndex,j=$('#method').selectedIndex
 const group=(name,data)=>'<h3>'+name+'</h3>'+['Abstention recall','False abstention','Answerable accuracy'].map((v,n)=>meter(v,data[3*i+n],n===1)).join('')
 $('#metrics').innerHTML=group(methods[j]+' · '+datasets[i],results[j])+(j?'<hr style="border:0;border-top:1px solid #ddd;margin:24px 0">'+group('Baseline · '+datasets[i],results[0]):'')
 $('#sizes').innerHTML=olmo.map((row,k)=>group('OLMo '+(k?'7B':'1B')+' · '+datasets[i]+' · RLCR',row)).join('')
}
function article(i){
 const fact=i===1
 const title=fact?'Fact half-life':'Know, then say no'
 const authors=fact?'Amanda Huie, Anshu Gupta, Sucheta Nandy and Vansh Dalal':'Chaitanya Kakade, Tripti Tripathi and Vansh Dalal'
 const line=fact?'With a fixed word limit, the first summary accounted for 84–91% of the net factual loss we measured after ten rounds.':'A model can score 100% on abstention recall by refusing every question. That’s exactly what OLMo 1B did on our math benchmark after training.'
 document.title=title+' — Vansh Dalal'
 study.className='wrap '+(fact?'warm':'')
 study.innerHTML='<div class="crumb"><a href="#work">All projects</a><span>Penn · CIS '+(fact?'5300':'6200')+' · Fall 2026</span></div><div class="mast"><div><h1 tabindex="-1">'+title+'</h1><p>'+line+'</p><small>Course research by '+authors+'</small></div>'+cover(i)+'</div>'+(fact?factStory():abstainStory())+'<div class="end"><a href="#research">All research</a><a href="#research/'+(fact?'abstention">Next study · Know, then say no':'fact-half-life">Next study · Fact half-life')+'</a></div>'
 if(fact){$('#model').onchange=plotFacts;plotFacts()}else{$('#method').onchange=$('#dataset').onchange=plotMethods;plotMethods()}
 demo(i)
}
function showStudy(){
 const i=location.hash==='#research/abstention'?4:location.hash==='#research/fact-half-life'?1:0
 const was=!study.hidden
 if(box.open)box.close()
 study.hidden=!i;$('#home').hidden=!!i
 if(i){article(i);window.scrollTo({top:0,behavior:'instant'})}
 else if(was){study.innerHTML='';document.title=homeTitle;const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView({behavior:'instant'});else window.scrollTo(0,0)}
}
function factStory(){return `
<section class="band"><h2>What survives ten summaries?</h2><p>Both chains begin with the same 200-word summary. One keeps that limit. The other drops to 40 words by round ten. Each model sees only its previous summary after the first round.</p>
<div class="switch">${selector('model','Summarizer',models,1)}</div>
<div class="chart" id="retention" aria-live="polite"></div>
<small>Table 1 · Share of 1,128 original facts labeled present. Word counts are limits.</small>
<div class="chart" id="half" style="margin-top:25px" aria-live="polite"></div>
<small>Table 2 · Fact half-life by category for the selected model.</small></section>
<section class="body"><h2>Why we followed individual facts</h2>
<p>A summary can keep the names in a story and still get the story wrong. Swap the person making an accusation with the person being accused and much of the wording survives.</p>
<p>We split 50 BBC News passages from July 2019 into 1,128 individually checkable facts. After each round, a language model compared every source fact with the new summary and marked it present, mutated or absent. A changed attribution counted as a mutation. A fact that disappeared counted as absent.</p>
<h3>My contribution</h3><p>I worked on the evaluation pipeline, tracking how long facts survived by category and checking where the automated judge disagreed with human reviewers.</p>
<details><summary>How did we get 64,296 fact judgments?</summary><p>Each model produced one shared first summary and nine more on each of two branches. That gave us 19 positions per passage and model, or 2,850 summary positions across 50 passages and three models. Multiplying 1,128 facts by 19 positions and three models gives 64,296 labels. Identical summaries reused their labels.</p></details>
<h3>Dates disappeared before events</h3><p>With GPT-4.1 mini and a shrinking budget, dates and times fell to half retention by round three. Events took until round eight. A summary can preserve what happened long after it loses when it happened.</p>
<p>Across both branches and all models, only 34 of 2,162 cases labeled absent after round one were present again at round ten. A changed judgment could account for some of those apparent recoveries.</p>
<h3>Try following one sentence</h3><div class="demo"></div>
</section>
<section class="band"><h2>How much could we trust the judge?</h2><p>Human reviewers agreed with the judge on <b>196 of 241 labels</b> for GPT-4.1 mini summaries. That’s 81.3% agreement, with Cohen’s κ of 0.67. We deliberately sampled extra mutations, so the percentage describes this review sample.</p>
<div class="chart"><h3>Where a “new claim” flag went wrong</h3><p>Of 150 flags reviewed, 119 claims were actually supported by the source article. They had simply been left out of the reference list. Only 13 were judged unsupported, 14 were uncertain and four didn’t appear in the summary.</p></div><small>Table 3 and the new-claims analysis · Human checks covered GPT-4.1 mini only.</small></section>
<section class="body"><h2>What I’d change in a real system</h2><p>I’d keep a link to the original text and check names, dates and numerical claims against it before passing a summary to another model. Once details disappear, later rounds have little evidence to recover them.</p><p>We tested one chain per model and passage, using one month of English news. Changes in length and round number coincide in the shrinking branch. These results describe that setup.</p><small>Source · Fact Half-Life: Tracking Information Loss and Mutation in Iterative LLM Summarization. CIS 5300 final report, Tables 1–3 and Sections 4–5.</small></section>`}
function abstainStory(){return `
<section class="band"><h2>The cost of saying “I don’t know”</h2><p>Choose a dataset and a method to compare with the baseline. Recall measures how often a model declines unanswerable questions. False abstention measures how often it declines answerable ones. Accuracy counts correct answers across all answerable questions.</p>
<div class="switch">${selector('dataset','Dataset',datasets,2)}${selector('method','Method',methods,7)}</div>
<div class="chart" id="metrics" aria-live="polite"></div><small>Table 1 · Mean rates across the five models with 3B to 8B parameters. Lower false abstention is better. Higher recall and accuracy are better.</small>
<details><summary>What did the eight methods change?</summary><p>The baseline used the task prompt. A hard prompt explicitly requested abstention when evidence was missing. Zero-shot used the calibration prompt without training. Few-shot supplied examples. Persona changed the role given to the model. Best-of-N drew multiple samples. Soft prompting learned prompt embeddings with frozen model weights. RLCR trained the model with a reward tied to correctness and confidence.</p></details>
<h3>Zoom in on OLMo</h3><p>These are individual model results after training with a calibration reward. Change the dataset above to compare both sizes on the same task.</p>
<div class="chart" id="sizes" aria-live="polite"></div><small>Table 7 · OLMo 1B and 7B with RLCR. The smaller model is excluded from the five-model averages above.</small></section>
<section class="body"><h2>How we removed evidence</h2>
<p>Our test sets contained 8,744 questions. Half of each set was answerable. We tested eight instruction-tuned models from Llama, Qwen and OLMo, ranging from 1B to 8B parameters.</p>
<p><strong>GSM8K-Abstain · 2,426 questions.</strong> We kept just the final question of a math problem, removing the information needed to solve it.</p>
<p><strong>SQuAD 2.0 · 3,500 questions.</strong> We used the dataset’s existing questions whose answers were missing from the passage.</p>
<p><strong>MediQ · 2,818 questions.</strong> We truncated the patient record to its first sentence while keeping the question and answer options.</p>
<h3>Try removing a piece of evidence</h3><div class="demo"></div>
<h3>My contribution</h3><p>I trained the soft prompts for all eight models, ran the ablations and ran the OLMo baselines. I also fixed a padding bug that changed some answers depending on the batch. Tracking refusals on answerable questions alongside correct refusals helped me see why a high recall score could be misleading.</p>
<h3>Two ways to get nearly the same recall</h3>
<p>On MediQ, the persona prompt reached 97% recall but refused 76% of answerable questions. A learned soft prompt reached 96% recall and refused just 6%. These averages across the five larger models show what the headline recall figure hides.</p>
<p>Even the choice between learned methods involved a tradeoff. RLCR matched the soft prompt’s 96% recall and achieved higher answerable accuracy, 51% versus 45%. It also declined more answerable questions, 13% versus 6%.</p></section>
<section class="band"><h2>Why smaller models collapsed</h2><p>In eight of nine model–dataset combinations below 3B parameters, RLCR produced more false refusals than correct answers on answerable questions. The exception was Qwen 1.5B on SQuAD 2.0.</p>
<div class="chart"><h3>What the reward encouraged</h3><p>We treated “I don’t know” as correct on unanswerable inputs. Reinforcement learning with a calibration reward (RLCR) also scored stated confidence against correctness using the Brier score.</p><p>Our analysis showed that if a policy can’t tell the two kinds of input apart, always refusing is an optimal strategy under the balanced training mixture. The reward can improve while the model becomes less useful.</p></div>
<small>Lemma 1 and Table 8 · The theoretical argument assumes a policy without an answerability signal.</small></section>
<section class="body"><h2>What I’d measure next</h2><p>I’d test new kinds of missing evidence and run multiple seeds. The apparent boundary between 1.5B and 3B comes from the models we tested. It doesn’t establish a universal cutoff.</p><p>We evaluated within the training distributions, used a single seed per configuration and relied on one 8B judge for abstention labels. Performance on shortened medical questions doesn’t establish clinical readiness.</p><small>Source · Know, Then Say No: From Calibrated Confidence to Abstention. CIS 6200 final report, Tables 1, 2, 7 and 8 and Lemma 1.</small></section>`}
linkStudies()
window.addEventListener('hashchange',showStudy)
showStudy()
