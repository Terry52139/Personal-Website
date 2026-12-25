// Project pages. Short ones use body, longer ones use html and can run start once they are on screen.

// Row of buttons where one is active. pick(index) fills in whatever depends on the choice.
function choices(id, pick) {
  const buttons = [...document.querySelectorAll('#' + id + ' button')]
  const choose = i => { buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); pick(i) }
  buttons.forEach((b, i) => b.onclick = () => choose(i))
  choose(0)
}

// FAQ project. Best setting for each embedding model: share of questions in a group that match its main topic, and share left ungrouped.
const embeddings = [['all-MiniLM', 79.8, 45.6], ['e5-large', 73.5, 52.6], ['OpenAI large', 73.5, 44.6], ['OpenAI large, shortened', 72.8, 45.0], ['mxbai-large', 70.5, 52.3], ['all-mpnet', 69.0, 48.6], ['bge-base', 60.8, 53.2]]
// 323 pairs of posts I labeled by hand, by similarity in steps of 0.025 from 0.70 up: real repeats, then different questions.
const repeats = [51, 48, 35, 31, 11, 10, 2, 3, 0, 2], different = [54, 41, 18, 6, 4, 6, 1, 0, 0, 0]
const sum = list => list.reduce((a, b) => a + b, 0)

function startFaq() {
  const select = document.getElementById('embedding-measure')
  select.onchange = () => {
    const k = select.selectedIndex + 1
    document.getElementById('embedding-bars').innerHTML = bars([['', embeddings.map((m, i) => [m[0], m[k], i ? 'quiet' : ''])]], 1)
  }
  select.onchange()

  const cutoff = document.getElementById('cutoff'), pairs = document.getElementById('pairs')
  for (let b = repeats.length - 1; b >= 0; b--) for (const [kind, n] of [['same', repeats[b]], ['other', different[b]]])
    for (let i = 0; i < n; i++) { const dot = document.createElement('i'); dot.className = kind; dot.dataset.step = b; pairs.append(dot) }
  cutoff.oninput = () => {
    const c = +cutoff.value, right = sum(repeats.slice(c)), wrong = sum(different.slice(c)), value = (.7 + c * .025).toFixed(3)
    cutoff.setAttribute('aria-valuetext', value)
    document.getElementById('cutoff-value').textContent = value
    pairs.querySelectorAll('i').forEach(d => d.classList.toggle('off', +d.dataset.step < c))
    document.getElementById('cutoff-result').innerHTML = `Flags <strong>${right + wrong} pairs</strong>. ${right} are real repeats and ${wrong} are not, so it’s right <strong>${Math.round(100 * right / (right + wrong))}%</strong> of the time. It catches ${Math.round(100 * right / sum(repeats))}% of the repeats I labeled.`
  }
  cutoff.oninput()
}

const ticketPaths = [
  ['Read the new ticket from Freshdesk.', 'Classify it as something the tool can solve.', 'Pull out the details the internal API needs and call it.', 'Reply to the customer that the issue is resolved.'],
  ['Read the new ticket from Freshdesk.', 'Classify it as something the tool can’t solve.', 'Reply from a standard template, personalized to the customer and their ticket.']
]
const startSigma = () => choices('ticket-choice', i => {
  document.getElementById('ticket-path').innerHTML = ticketPaths[i].map(t => `<li>${t}</li>`).join('')
})

// LiftLogger. The same correction loop as the prototype, run on trips of 10 floors.
function startLift() {
  const slider = document.getElementById('real-speed')
  slider.oninput = () => {
    const real = +slider.value, actual = real * 10, rows = [], halved = []
    let speed = 6.08, sigma = 4.988, signs = []
    for (let n = 1; n <= 12; n++) {
      const predicted = 10 * 15.6 / speed, error = actual - predicted, onTime = Math.abs(error) <= 2
      rows.push([error, onTime])
      if (onTime) break
      speed = Math.min(20, Math.max(1, speed - sigma * Math.min(1, error / predicted)))
      signs.push(Math.sign(error))
      if (signs.length >= 4 && signs.slice(-4).every((v, i, all) => !i || v !== all[i - 1])) { sigma /= 2; signs = []; halved.push(n) }
    }
    const shown = e => (e < 0 ? '−' : '+') + Math.abs(e).toFixed(1) + ' s'
    slider.setAttribute('aria-valuetext', real.toFixed(1) + ' seconds')
    document.getElementById('real-speed-value').textContent = real.toFixed(1) + ' seconds'
    const widest = Math.max(...rows.map(r => Math.abs(r[0])))
    document.getElementById('lift-arrivals').innerHTML = rows.map(([e, ok], i) => `<div class="bar"><span>Arrival ${i + 1}, ${ok ? 'on time' : e < 0 ? 'early' : 'late'}</span><div class="track"><div class="${ok ? '' : 'quiet'}" style="width:${Math.max(3, 100 * Math.abs(e) / Math.max(widest, 20))}%"></div></div><b>${shown(e)}</b></div>`).join('')
    document.getElementById('lift-result').innerHTML = rows.length === 1 ? 'The first guess was already close enough.' :
      `On time at <strong>arrival ${rows.length}</strong>.` + (halved.length ? ` The errors kept switching between early and late, so the corrections were halved after arrival ${halved.join(' and ')}.` : '')
  }
  slider.oninput()
}

const pages = {
  'work/course-faq': {
    title: 'Course FAQ automation', figure: 'faq', start: startFaq,
    lead: 'An LLM pipeline that turns recurring forum questions into FAQ drafts for CIS 5210, Penn’s AI course.',
    facts: [['Where', 'Penn Engineering'], ['When', 'Built Jun to Sep 2026, still in use'], ['My part', 'Design, code, experiments and documentation'], ['Tools', 'Python, SentenceTransformers, HDBSCAN, GPT-5, Git'], ['Used by', 'A course of 700+ students']],
    html: `
<h2>What it does</h2>
<p>The same questions come up on the course forum every semester. The pipeline finds them and drafts the answers. It can run on a whole semester, a range of weeks or a single topic.</p>
<ol class="process">
<li><strong>Clean.</strong> Remove names and student IDs, greetings and sign-offs, and swap code, images and links for placeholders.</li>
<li><strong>Group.</strong> Turn each question into an embedding and let HDBSCAN find the ones that keep coming up. One-off questions are left out.</li>
<li><strong>Trim.</strong> Remove repeated posts inside each group and keep the newest.</li>
<li><strong>Draft.</strong> Send each group and its discussions to GPT-5, which writes the questions and answers and lists the posts it used.</li>
<li><strong>Review.</strong> A TA corrects, removes or approves every draft. Nothing is posted automatically.</li>
</ol>

<h2>Choosing the embedding model</h2>
<p>I ran seven embedding setups on 327 questions from one semester, with 30 clustering settings each, and labeled the topics by hand to check how many questions landed in the right group. The smallest model won.</p>
<label>Compare by<select id="embedding-measure"><option>On-topic questions (higher is better)</option><option>Left ungrouped (lower is better)</option></select></label>
<div class="result" id="embedding-bars" aria-live="polite"></div>
<p>Among the finalists, all-MiniLM also found 79% of each topic’s questions on average, against 76% for OpenAI’s large model. It’s free and runs locally, so the choice was easy.</p>

<h2>How much to send the LLM</h2>
<p>Sending every post costs more, so I tried sending 40% of each group, picked at random or picked to be as varied as possible. Head TAs rated the FAQs without knowing which method made them. Sending everything won clearly, so that’s what the pipeline does. Letting GPT-5 reason for longer didn’t make those FAQs better either.</p>

<h2>Checking the sources</h2>
<p>Every answer has to link to the posts behind it. I compared asking GPT-5 for its sources with looking up the nearest posts by similarity, then opened every link on four test groups. GPT-5’s links were valid 95% of the time on average, against 70% for the lookup.</p>

<h2>Removing repeated posts</h2>
<p>One group had about 20 posts announcing recitations. To find repeats like these, I labeled 323 pairs of similar posts by hand and tested where to draw the line. Try it:</p>
<label for="cutoff">Similarity cutoff: <span id="cutoff-value"></span></label>
<input type="range" id="cutoff" min="0" max="8" step="1" value="3">
<div class="pairs" id="pairs" aria-hidden="true"></div>
<p class="key"><span><i class="same"></i>Real repeat</span><span><i class="other"></i>Different question</span><span><i class="off"></i>Not flagged</span></p>
<p id="cutoff-result" role="status"></p>
<p>The pipeline uses 0.775. A lower cutoff finds more repeats but starts deleting useful posts, and losing a real question is worse than keeping a repeat.</p>

<h2>What didn’t work</h2>
<p><strong>Shrinking the embeddings first.</strong> Fewer questions were left out, but the groups mixed more topics, so I kept all 384 dimensions.</p>
<p><strong>Comparing titles and text separately.</strong> I expected this to catch repeats better. Real repeats and different questions overlapped everywhere, so I dropped it.</p>
<p><strong>Exam weeks.</strong> So many related posts arrive at once that they can merge into one giant group. The pipeline now stops with a warning if a single group holds more than 35% of the posts.</p>

<h2>Where it is now</h2>
<p>I documented the system and the experiments and handed both to Penn Engineering Online. I still run it to produce the course’s FAQs.</p>`,
    links: [['My LinkedIn post about the project', 'https://www.linkedin.com/posts/vansh-dalal_artificialintelligence-machinelearning-activity-7509237512184176641-cyUS']]
  },
  'work/enterprise-retrieval': {
    title: 'Retrieval for support and QA teams', figure: 'retrieval', start: startSigma,
    lead: 'AccelTest drafts test cases. Resolvify answers support tickets. I built both during my internship at Sigma Infosolutions.',
    facts: [['Where', 'Sigma Infosolutions, Ahmedabad'], ['When', 'Jan to Jun 2025'], ['Tools', 'Flask, JavaScript, Claude, Qdrant, SentenceTransformers, PostgreSQL, Docker, Selenium, Git'], ['Connected to', 'ClickUp, Freshdesk and an internal API'], ['Also', 'My BTech capstone project at VIT']],
    html: `
<h2>The problem</h2>
<p>The same support issues and testing scenarios come up often. A general chatbot doesn’t save much time, because someone has to explain the client’s product to it every time. Both tools start by searching that client’s own history, then give Claude what they find.</p>

<h2>AccelTest, for testers</h2>
<ol class="process">
<li>Pick a client, then paste a requirement or enter a ClickUp task ID.</li>
<li>The tool finds related test cases and documents from that client.</li>
<li>Claude drafts test cases with steps, test values, expected results and severity.</li>
<li>The tester edits them, rejects them or asks for changes.</li>
<li>Approved ones go to ClickUp and are saved, so the next search can find them.</li>
</ol>
<p>Testers can limit it to the client’s own data, or let it add general testing knowledge.</p>

<h2>Resolvify, for support</h2>
<p>The first version helped a person answer. It pulled in a Freshdesk ticket, found the three closest past tickets, and drafted a reply that the agent could edit and save back to the ticket as a private note.</p>
<p>I then connected it to an internal API so it could close some tickets by itself.</p>
<div class="choices" id="ticket-choice" role="group" aria-label="Choose a type of ticket"><button type="button">A ticket it can solve</button><button type="button">A ticket it can’t</button></div>
<ol class="process" id="ticket-path" aria-live="polite"></ol>

<h2>Keeping clients apart</h2>
<p>Each client has its own collections in Qdrant for test cases, tickets and transcripts, and a search only runs inside the chosen client’s. Together they held about 5,000 vectors. Logins and permissions are in PostgreSQL.</p>

<h2>Choosing a Claude model</h2>
<p>I compared the models available at the time on quality, speed and price. Sonnet was the best balance for everyday use. Opus did better on long, complicated requirements, and Haiku suited large batches of simple work.</p>
<table class="plain"><caption>Price per million tokens, early 2025</caption><thead><tr><th scope="col">Model</th><th scope="col">Input</th><th scope="col">Output</th></tr></thead><tbody>
<tr><th scope="row">Claude 3 Opus</th><td>$15</td><td>$75</td></tr><tr><th scope="row">Claude 3.7 Sonnet</th><td>$3</td><td>$15</td></tr><tr><th scope="row">Claude 3.5 Haiku</th><td>$0.80</td><td>$4</td></tr></tbody></table>

<h2>Testing with real users</h2>
<p>QA and support staff tried both tools as beta users. Their feedback turned up bugs and led to changes in the interface, the prompts and the way answers were laid out.</p>

<h2>Other work there</h2>
<p><strong>Moving data between websites.</strong> I automated moving data from one website to another with Selenium.</p>
<p><strong>Staffing.</strong> I designed a tool that ranks employees for a project from 60+ resumes and writes a reason for each match.</p>`,
    links: []
  },
  'work/bookmarkd': {
    title: 'BookMark’d', figure: 'books',
    lead: 'A library app that searches 500,000 books and recommends what to read next.',
    facts: [['Course', 'Databases, CIS 5500 at Penn, Spring 2026'], ['Team', 'Amanda Huie, Ria Kundra, Tony Vu and Vansh Dalal'], ['My part', 'Backend, query design and data preparation'], ['Tools', 'Node.js, Express, PostgreSQL, Python, React']],
    html: `
<h2>What it does</h2>
<p>People can search the library, see what they’ve borrowed and get recommendations. Admins can see overdue loans and what each one costs. The books and 240,000 authors come from Goodreads, and the 10,000 members are made up.</p>

<h2>What I built</h2>
<p>I wrote the backend in Node.js and Express: search, profiles, recommendations, and logins with a password, Google or Facebook. I designed the search, ranking and recommendation queries and built the API around them. I also prepared the data and generated the members’ logins and loans.</p>

<h2>Getting to 500,000 books</h2>
<p>I kept books in the genres we wanted with titles in the Latin alphabet, then sampled evenly through the file so that no part of it was over-represented. It reads the file in small batches, so the whole thing never has to fit in memory.</p>
<div class="result"><div class="bars">
<div class="bar"><span>Goodreads</span><div class="track"><div class="quiet" style="width:100%"></div></div><b>2.3M</b></div>
<div class="bar"><span>After filtering</span><div class="track"><div class="quiet" style="width:49.8%"></div></div><b>1.14M</b></div>
<div class="bar"><span>In the app</span><div class="track"><div style="width:21.7%"></div></div><b>500K</b></div>
</div></div>
<p>Goodreads stores authors, genres and similar books as lists inside each book. I split those into their own tables and loaded everything in files of 100,000 rows.</p>

<h2>Recommendations</h2>
<p>The app starts from one book, finds the books listed as similar to it, then goes one step further to the books similar to those. That second step brings in books you wouldn’t reach from the first list. A separate list shows what people who borrowed the same book also borrowed.</p>
<details><summary>See the query</summary><pre><code>WITH hop1 AS (
  SELECT DISTINCT similar_book_id AS id
  FROM similar_books
  WHERE book_id = $1
),
hop2 AS (
  SELECT DISTINCT s.similar_book_id AS id
  FROM similar_books s
  JOIN hop1 ON s.book_id = hop1.id
)
SELECT b.title, b.average_rating
FROM books b
JOIN (SELECT id FROM hop1 UNION SELECT id FROM hop2) r
  ON b.book_id = r.id
WHERE b.book_id != $1
ORDER BY b.average_rating DESC
LIMIT 20;</code></pre><p class="source">Shortened. The full version also collects the author names.</p></details>

<h2>Rankings</h2>
<p>Sorting by average rating puts a book with three perfect reviews above one with thousands of good ones. The top list pulls books with few ratings towards the overall average, so they need more good reviews to climb. The trending list compares recent borrowing with the period before it.</p>`,
    links: [['Code on GitHub', 'https://github.com/Terry52139/5500_Databases']]
  },
  'work/clinical-delays': {
    title: 'Clinical documentation delays',
    lead: 'How long after something happens to a patient does it get written down?',
    facts: [['Where', 'Smarter Care Datathon, Penn Nursing and Engineering'], ['When', 'Sep 2025'], ['Team', '8 people'], ['Tools', 'Python, BigQuery, SQL, OpenAI APIs']],
    figure: 'clinical',
    body: [
      ['The analysis', ['MIMIC-IV stores both the time of a clinical event and the time it was recorded. I analyzed more than 45 million rows in BigQuery and Python, and we found a gap of about one hour between the two.']],
      ['The prototype', ['I helped build a tool that turns speech into a clinical note, using OpenAI APIs and patient records indexed in SQL. It was a datathon prototype and hasn’t been tested in a clinic. Our team received the Peer Participation Award.']]
    ],
    links: []
  },
  'work/liftlogger': {
    title: 'LiftLogger', figure: 'lift', start: startLift,
    lead: 'An elevator arrival predictor that times every arrival and corrects itself.',
    facts: [['Patent application', '“Adaptive Elevator Real-Time Services Using Reinforcement Learning”, India, 202541103110'], ['Status', 'Published 2025, under examination'], ['Applicant', 'Vellore Institute of Technology'], ['Inventors', 'Dr. Nalini N, Dr. J Anuradha, Vansh Dalal, Pal Patel and Shreyansh Pampaniya'], ['Tools', 'Python, pandas, JavaScript, jQuery']],
    html: `
<h2>Starting from real elevators</h2>
<p>I used the Tidy Tuesday elevator dataset and kept the 9,766 passenger elevators in Manhattan. Their average speed, about 6.1 feet per second, is the predictor’s first guess for any elevator.</p>

<h2>Correcting itself</h2>
<p>A single average can’t be right for every elevator, so I designed a closed loop. You enter your floor and the app predicts the arrival time. When the elevator gets there, it subtracts the predicted time from the actual one, and the sign says what to do:</p>
<dl class="facts">
<div><dt>Negative</dt><dd>The elevator was faster than predicted, so raise the speed estimate.</dd></div>
<div><dt>Positive</dt><dd>It was slower than predicted, so lower the estimate.</dd></div>
</dl>
<p>A bigger error gets a bigger correction, scaled by how much elevator speeds vary in the dataset. Sometimes that overshoots, and the errors get stuck switching between early and late. The app remembers the recent signs, and when it sees that pattern it halves its corrections. Nobody has to tell it anything except their floor.</p>

<h2>Try it</h2>
<p>Choose how long an elevator really takes per floor. The predictor doesn’t know this number. It only sees when the elevator arrives. Very slow elevators are the hard case.</p>
<label for="real-speed">Real time per floor: <span id="real-speed-value"></span></label>
<input type="range" id="real-speed" min="1.5" max="8" step="0.5" value="5">
<div class="result" id="lift-arrivals"></div>
<p id="lift-result" role="status"></p>
<p class="source">Same method as the prototype, on trips of 10 floors. Within two seconds counts as on time.</p>

<h2>Fitting it to an existing elevator</h2>
<p>The patent application describes a small device that can be added to an older elevator. It reads the signals already going to the floor display and the load indicator, works out the floor, direction and how full it is, and sends that over Wi-Fi. It never touches the elevator’s own controls.</p>

<h2>What’s simulated</h2>
<p>We didn’t have access to elevator hardware, so everything was tested in simulation. In the tests for the patent application, predictions came within two seconds of the real arrival after 50 rounds. The prototype online runs simulated elevators, each with its own real speed. The page shows every elevator’s floor, direction, load and arrival time, along with the errors from its last few arrivals.</p>`,
    links: [['Code on GitHub', 'https://github.com/Terry52139/LiftLogger'], ['Try the prototype', 'https://terry52139.github.io/LiftLogger/LiftDetails/DropDown.html']]
  }
}
