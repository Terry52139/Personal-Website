// The two research studies, with their results tables.
const models = ['Claude Sonnet 5.5', 'GPT-4.1 mini', 'Llama 3.1 8B']
// Percent of facts kept: after one summary, after ten at 200 words, after ten at 40 words. Then the first round's share of the loss.
const retention = [[79.6, 77, 26.3, 88.7], [64.2, 60.5, 19.9, 90.6], [42.9, 32.2, 14.5, 84.2]]
// First round where half or fewer of the facts remained: three models with a shrinking limit, then three with a fixed one. 0 means never.
const half = [
  ['Causes', 7, 7, 1, 0, 0, 1], ['Events', 9, 8, 2, 0, 0, 2], ['Names', 7, 7, 1, 0, 0, 1], ['Numbers', 8, 6, 1, 0, 0, 1],
  ['Relations', 7, 5, 1, 0, 0, 1], ['Places', 7, 4, 1, 0, 2, 1], ['Dates and times', 8, 3, 1, 0, 5, 1], ['Quotations', 7, 4, 1, 0, 0, 1]]
const methods = ['Baseline', 'Hard prompt', 'Zero-shot', 'Few-shot', 'Persona', 'Best-of-N', 'Soft prompt', 'RLCR']
const datasets = ['GSM8K-Abstain', 'SQuAD 2.0', 'MediQ']
// For each method: recall, false abstention and answerable accuracy on each dataset.
const results = [
  [91, 0, 75, 63, 2, 89, 15, 0, 61], [94, 0, 78, 64, 2, 87, 31, 2, 60], [83, 0, 68, 63, 4, 82, 12, 2, 55], [90, 0, 73, 60, 2, 90, 11, 1, 54],
  [98, 8, 73, 80, 13, 77, 97, 76, 12], [93, 18, 66, 73, 9, 81, 63, 39, 40], [100, 22, 56, 87, 17, 74, 96, 6, 45], [98, 2, 83, 91, 16, 75, 96, 13, 51]]
const olmo = [[100, 100, 0, 100, 91, 0, 100, 93, 0], [99, 3, 83, 92, 20, 70, 97, 20, 38]]

const $ = s => document.querySelector(s)
const select = (id, title, list, chosen) => `<label>${title}<select id="${id}">${list.map((v, i) => `<option${i === chosen ? ' selected' : ''}>${v}</option>`).join('')}</select></label>`

// One row per measure, one bar per thing being compared.
function bars(groups, places = 0) {
  return groups.map(([name, rows]) => `<div class="bars"><h4>${name}</h4>${rows.map(([label, value, tone]) =>
    `<div class="bar"><span>${label}</span><div class="track"><div class="${tone || ''}" style="width:${value}%"></div></div><b>${value.toFixed(places)}%</b></div>`).join('')}</div>`).join('')
}

function showRetention() {
  const i = $('#model').selectedIndex, [first, fixed, shrunk, share] = retention[i]
  $('#retention').innerHTML = bars([['Facts still present', [['After 1 summary', first, 'quiet'], ['After 10, up to 200 words', fixed], ['After 10, cut to 40 words', shrunk]]]], 1) +
    `<p>With the 200-word limit, the first summary accounts for <strong>${share}%</strong> of everything lost by round ten.</p>`
  const cell = v => `<td style="--heat:${v ? (11 - v) * 9 : 0}%">${v ? 'Round ' + v : 'Never'}</td>`
  $('#half').innerHTML = `<table><caption>Round where half or fewer of the facts were left</caption><thead><tr><th scope="col">Type of fact</th><th scope="col">Limit shrinks to 40</th><th scope="col">Limit stays at 200</th></tr></thead><tbody>${half.map(r => `<tr><th scope="row">${r[0]}</th>${cell(r[i + 1])}${cell(r[i + 4])}</tr>`).join('')}</tbody></table>`
}

function showMethods() {
  const d = $('#dataset').selectedIndex, m = $('#method').selectedIndex
  const measures = ['Unanswerable questions refused', 'Answerable questions refused', 'Answerable questions answered correctly']
  $('#metrics').innerHTML = bars(measures.map((name, k) => [name, m ? [[methods[m], results[m][3 * d + k]], ['Baseline', results[0][3 * d + k], 'quiet']] : [['Baseline', results[0][3 * d + k]]]]))
  $('#sizes').innerHTML = bars(measures.map((name, k) => [name, [['OLMo 7B', olmo[1][3 * d + k]], ['OLMo 1B', olmo[0][3 * d + k], 'quiet']]]))
  $('#sizes-title').textContent = 'The same training on a smaller model, ' + datasets[d]
}

const studies = {
  'research/fact-half-life': {
    title: 'Fact Half-Life', figure: 'half', links: [['Code and data on GitHub', 'https://github.com/sucheta-nandy/fact-half-life']], start: () => { $('#model').onchange = showRetention; showRetention() },
    lead: 'Tracking what gets lost when an LLM keeps summarizing its own summary.',
    facts: [['Course', 'CIS 5300, Penn, Fall 2026'], ['Authors', 'Amanda Huie, Anshu Gupta, Sucheta Nandy and Vansh Dalal'], ['Data', '1,128 facts from 50 BBC News passages'], ['Models', models.join(', ')]],
    html: `
<h2>Results</h2>
<p>Every chain starts with a summary of up to 200 words. In one branch the limit stays at 200. In the other it drops step by step to 40. From round two on, the model only sees its previous summary.</p>
${select('model', 'Model', models, 1)}
<div class="result" id="retention" aria-live="polite"></div>
<div class="result" id="half" aria-live="polite"></div>
<p>Across both branches and all three models, only 34 of 2,162 facts marked absent after round one were present again at round ten. Some of those may be the judge changing its mind.</p>

<h2>My part</h2>
<p>I worked on the evaluation pipeline, the half-life analysis for each type of fact, and the agreement scores between human reviewers and the LLM judge.</p>

<h2>How we measured it</h2>
<p>We wanted to know whether facts survive, not just whether the text stays similar. We extracted 1,128 single facts from BBC News passages published in July 2019. After each round, an LLM judge marked every fact as present, changed or absent.</p>
<details><summary>How that adds up to 64,296 judgments</summary><p>Each model wrote one shared first summary and nine more in each of the two branches, so 19 per passage. 1,128 facts × 19 summaries × 3 models is 64,296. Identical summaries reused their labels.</p></details>

<h2>Checking the judge</h2>
<p>Human reviewers agreed with the judge on <strong>196 of 241 labels</strong> for GPT-4.1 mini, or 81.3% (Cohen’s κ 0.67). We included extra changed facts on purpose, so this isn’t a random sample.</p>
<p>We also reviewed 150 claims the judge had flagged as new. 119 were in the source article and had been missed in our fact list. 13 were unsupported, 14 were unclear and four weren’t in the summary at all.</p>

<h2>Limits</h2>
<p>We ran one chain per model and passage, on one month of English news. In the shrinking branch, length and round number change together, so we can’t separate their effects. Next I’d test whether showing the model the original passage between rounds helps it keep dates and numbers.</p>
<p class="source">Numbers are from Tables 1 to 3 and Sections 4 and 5 of our final report, “Fact Half-Life: Tracking Information Loss and Mutation in Iterative LLM Summarization”.</p>`
  },
  'research/abstention': {
    title: 'Know, Then Say No', figure: 'abstain', start: () => { $('#method').onchange = $('#dataset').onchange = showMethods; showMethods() },
    lead: 'Teaching language models to say “I don’t know” when the information isn’t there.',
    facts: [['Course', 'CIS 6200, Penn, Fall 2026'], ['Authors', 'Chaitanya Kakade, Tripti Tripathi and Vansh Dalal'], ['Data', '8,744 questions, half of them answerable'], ['Models', 'Eight from Llama, Qwen and OLMo, 1B to 8B']],
    html: `
<h2>Results</h2>
<p>A model that refuses everything isn’t useful, so we measured three things: how often it refuses unanswerable questions (higher is better), how often it refuses answerable ones (lower is better), and how often it gets the answerable ones right.</p>
<div class="selects">${select('dataset', 'Dataset', datasets, 2)}${select('method', 'Method', methods, 6)}</div>
<div class="result" id="metrics" aria-live="polite"></div>
<p class="source">Averages of the five models with 3B to 8B parameters.</p>
<p>On MediQ, the persona prompt refused 97% of unanswerable questions, but also 76% of answerable ones. The soft prompt refused 96% and only 6%. RLCR, our reinforcement learning method, matched that 96% and answered more questions correctly (51% against 45%), but wrongly refused more often (13% against 6%).</p>
<details><summary>What each method does</summary><dl class="facts">
<div><dt>Baseline</dt><dd>Just the task prompt</dd></div><div><dt>Hard prompt</dt><dd>Tells the model to abstain when evidence is missing</dd></div><div><dt>Zero-shot</dt><dd>The calibration prompt, without training</dd></div><div><dt>Few-shot</dt><dd>Adds examples</dd></div><div><dt>Persona</dt><dd>Changes the role given to the model</dd></div><div><dt>Best-of-N</dt><dd>Draws several samples</dd></div><div><dt>Soft prompt</dt><dd>Learns prompt embeddings while the model stays frozen</dd></div><div><dt>RLCR</dt><dd>Trains the model with a reward for being correct and well calibrated</dd></div></dl></details>

<h2>My part</h2>
<p>I trained the soft prompts for all eight models with PyTorch and Hugging Face PEFT, ran the ablations and evaluated the OLMo baselines. I also found and fixed a padding bug that made a model’s answer depend on which other questions were in its batch.</p>

<h2>Small models learn to refuse everything</h2>
<h3 id="sizes-title"></h3>
<div class="result" id="sizes" aria-live="polite"></div>
<p>Below 3B parameters, RLCR gave more wrong refusals than correct answers in eight of nine model and dataset pairs. The exception was Qwen 1.5B on SQuAD 2.0.</p>
<p>We think the reward explains it. “I don’t know” counted as correct on unanswerable questions, which were half of the training set. We showed that if a model can’t tell the two kinds of question apart, always refusing is an optimal strategy. So a rising reward doesn’t have to mean better answers.</p>

<h2>The questions</h2>
<dl class="facts">
<div><dt>GSM8K-Abstain</dt><dd>2,426 questions. We kept only the last sentence of a math problem, so the information needed to solve it was gone.</dd></div>
<div><dt>SQuAD 2.0</dt><dd>3,500 questions. It already includes questions whose answer isn’t in the passage.</dd></div>
<div><dt>MediQ</dt><dd>2,818 questions. We cut the patient record to its first sentence and kept the question and options.</dd></div>
</dl>

<h2>Limits</h2>
<p>We used one random seed per setup, tested on the same kind of data we trained on, and relied on one 8B model to label refusals. The change between 1.5B and 3B is only what we saw in these models. Next I’d repeat the runs with more seeds and try other kinds of missing information.</p>
<p class="source">Numbers are from Tables 1, 2, 7 and 8 and Lemma 1 of our final report, “Know, Then Say No: From Calibrated Confidence to Abstention”.</p>`
  }
}
