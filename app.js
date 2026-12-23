// Puts the page together: the picture that follows your scrolling, project pages and links between them.
const home = document.getElementById('home'), contact = document.getElementById('contact'), story = document.querySelector('.story')
const stage = document.getElementById('stage'), homeTitle = document.title
const order = ['work/course-faq', 'research/abstention', 'research/fact-half-life', 'work/enterprise-retrieval', 'work/bookmarkd', 'work/clinical-delays', 'work/liftlogger']
const detail = document.createElement('main')
detail.id = 'detail'; detail.className = 'wrap'; detail.hidden = true
story.before(detail)

// Skills list
document.getElementById('skill-list').innerHTML = Object.entries(skills).map(([group, list]) =>
  `<div><dt>${group}</dt><dd>${list.map(([name], i) => `<span><button type="button" class="word" data-skill="${name}">${name}</button>${i < list.length - 1 ? ',' : ''}</span>`).join(' ')}</dd></div>`).join('')
document.getElementById('skill-list').onclick = e => { const b = e.target.closest('[data-skill]'); if (b) openSearch(b.dataset.skill) }

// On a computer, one picture stays beside the text and changes as you read.
// On a phone it sits in the introduction, and each project has its own.
const small = matchMedia('(max-width: 900px)')
const showScene = picture(document.getElementById('stage-canvas')), stageText = document.getElementById('stage-text')
const articles = [...document.querySelectorAll('[data-project]')], sections = [...document.querySelectorAll('[data-scene]')]
const glow = document.querySelector('.glow'), steps = [...document.querySelectorAll('[data-step]')]
let factStep = 0, sceneNow = '', held = null, timers = []

function setScene(key) {
  const isFacts = key === 'facts', name = isFacts ? 'facts' + factStep : key
  if (name === sceneNow) return
  sceneNow = name
  showScene(name)
  stage.classList.toggle('with-steps', isFacts)
  if (isFacts) stageText.innerHTML = `<strong>${FACT_STEPS[factStep][1]}</strong> Each dot is one fact from BBC News, after GPT-4.1 mini kept summarizing its own summary. <a href="#research/fact-half-life">Read the study</a>`
  else stageText.textContent = sceneFor(name).caption
  steps.forEach((b, i) => b.setAttribute('aria-pressed', i === factStep))
}
function setStep(i) { factStep = i; if (sceneNow.startsWith('facts') || !sceneNow) setScene('facts') }
steps.forEach(b => b.onclick = () => { timers.forEach(clearTimeout); setStep(+b.dataset.step) })

function follow() {
  if (home.hidden) return
  if (small.matches) { setScene('facts'); return }
  const line = innerHeight * .5
  let key = 'facts', article = null
  for (const s of sections) if (s.getBoundingClientRect().top < line) key = s.dataset.scene
  const work = document.getElementById('work').getBoundingClientRect()
  if (work.top < line && work.bottom > line) {
    article = held || articles.find(a => a.getBoundingClientRect().bottom > line) || articles.at(-1)
    key = article.dataset.project
  }
  // At the very bottom, always finish on the envelope.
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 8) { key = 'envelope'; article = null }
  articles.forEach(a => a.classList.toggle('current', a === article))
  glow.style.opacity = article ? 1 : 0
  if (article) { glow.style.transform = `translateY(${article.offsetTop}px)`; glow.style.height = article.offsetHeight + 'px' }
  setScene(key)
}
let waiting = false
const schedule = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; follow() }) } }
addEventListener('scroll', () => { held = null; schedule() }, { passive: true })
articles.forEach(a => {
  a.onpointerenter = e => { if (e.pointerType === 'mouse') { held = a; schedule() } }
  a.onpointerleave = () => { held = null; schedule() }
  a.onfocusin = () => { held = a; schedule() }
  a.onfocusout = () => { held = null; schedule() }
})
function layout() {
  if (small.matches) document.querySelector('.hero').after(stage); else story.append(stage)
  sceneNow = ''; follow()
}
small.addEventListener('change', layout)
addEventListener('resize', schedule)

articles.forEach(a => mountFigure(a.querySelector('figure'), a.dataset.project))
picture(document.getElementById('envelope'))('envelope')
if (calm.matches) factStep = 3
else {
  // Gather out of a cloud, then play the experiment through once.
  showScene('cloud')
  timers = [1, 3].map((s, i) => setTimeout(() => setStep(s), 2300 + i * 2000))
}
layout()

// Project pages
function openPage(id) {
  const page = studies[id] || pages[id], next = order[(order.indexOf(id) + 1) % order.length], nextPage = studies[next] || pages[next]
  document.title = page.title + ', Vansh Dalal'
  detail.innerHTML = `
<p class="back"><a href="#work">All work</a></p>
<div class="opening"><div><h1 tabindex="-1">${page.title}</h1><p class="lead">${page.lead}</p>
<dl class="facts">${page.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
<figure id="page-figure"></figure></div>
<div class="prose">${page.html || page.body.map(([h, ps]) => `<h2>${h}</h2>${ps.map(p => `<p>${p}</p>`).join('')}`).join('')}
${page.links?.length ? `<ul class="links">${page.links.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>` : ''}</div>
<p class="next">Next: <a href="#${next}">${nextPage.title}</a></p>`
  mountFigure(document.getElementById('page-figure'), page.figure)
  page.start?.()
}
function route(first) {
  const id = location.hash.slice(1), isPage = id in studies || id in pages, wasPage = !detail.hidden
  const change = () => {
    if (isPage) {
      openPage(id)
      home.hidden = true; detail.hidden = false; story.classList.add('on-page')
      scrollTo({ top: 0, behavior: 'instant' })
      if (first !== true) detail.querySelector('h1').focus({ preventScroll: true })
    } else {
      detail.hidden = true; home.hidden = false; story.classList.remove('on-page'); detail.replaceChildren(); document.title = homeTitle
      const target = document.getElementById(id)
      if (target && id !== 'home') target.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' })
      follow()
    }
  }
  if (isPage || (wasPage && id !== 'contact')) {
    // Fade between pages where the browser supports it.
    if (first !== true && document.startViewTransition && !calm.matches) document.startViewTransition(change); else change()
  } else if (id === 'home' || !id) scrollTo({ top: 0 })
}
addEventListener('hashchange', route)
route(true)
