// Search over the site. It ranks prewritten entries by matching words. No model, no server.
const STOP = new Set('a an and any are as at be been can could did do does done for from had has have he her him his how i if in into is it its know knows me much many my of on or our please she so some tell than that the their them then there these they this to us was we were what which who whose why will with would you your vansh dalal experience experienced used use uses using work worked working works familiar good strong show give list find ever like really about thing things need status when most best biggest should skill skills year years get got'.split(' '))
const SYNONYMS = { ml: 'machine', llms: 'llm', cv: 'resume', js: 'javascript', postgres: 'postgresql', upenn: 'penn', uni: 'university', evals: 'evaluation', eval: 'evaluation', evaluate: 'evaluation', retrieve: 'retrieval', medicine: 'medical', studies: 'research', papers: 'paper', finetune: 'fine', refusals: 'refuse', lifts: 'elevator', salaries: 'salary' }

const words = s => s.toLowerCase().replace(/c\+\+/g, 'cpp').replace(/[’']/g, '').split(/[^a-z0-9]+/).filter(Boolean)
const stem = w => w.length < 5 || /ss$/.test(w) ? w : w.replace(/(ations?|ating|ated|ates?)$/, 'at').replace(/(ings?|ers?|ed|es|s)$/, '')

function distance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i), before = null
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]))
      if (before && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1)
    }
    before = prev; prev = row
  }
  return prev[b.length]
}

const index = []
function addEntry(title, keys, text, link, weight = 1) {
  const terms = new Map()
  const add = (s, w) => words(s).forEach(t => { if (!STOP.has(t) || w > 3) terms.set(t, Math.max(w, terms.get(t) || 0)) })
  add(text, 1.2); add(keys, 3); add(title, 5)
  index.push({ title, text, link, terms, weight })
}
entries.forEach(e => addEntry(...e))
for (const group of Object.values(skills)) for (const [name, keys, text, link] of group) {
  if (text) addEntry(name, keys, text, link, 1.1)
  else addEntry(name, keys, 'On my resume. None of the projects here use it.', ['Open my resume', RESUME], .9)
}
const gapWords = new Map()
for (const [topic, list] of Object.entries(gaps)) words(list).forEach(w => gapWords.set(w, topic))

function matchTerm(q, terms) {
  let best = 0
  for (const [term, weight] of terms) {
    let s = 0
    if (term === q) s = 1
    else if (stem(term) === stem(q)) s = .9
    else if (q.length >= 3 && term.startsWith(q)) s = .7
    else if (q.length >= 6 && term.length >= 5) {
      const limit = q.length >= 8 ? 2 : 1
      if (term[0] === q[0] && distance(q, term, limit) <= limit) s = .55
    }
    if (s) best = Math.max(best, s * weight)
  }
  return best
}

function search(query) {
  const all = words(query)
  let tokens = all.filter(w => !STOP.has(w)).map(w => SYNONYMS[w] ?? w).filter(Boolean)
  // "What have you worked on?" has no searchable words. Answer with the projects.
  if (all.length && !tokens.length) tokens = /yourself|about|who/.test(query.toLowerCase()) ? ['background'] : /why/.test(query.toLowerCase()) ? ['hire'] : ['project']
  const topics = [...new Set(tokens.map(t => gapWords.get(t)).filter(Boolean))]
  tokens = [...new Set(tokens.filter(t => !gapWords.has(t)))]
  const hits = tokens.map(t => index.map(e => matchTerm(t, e.terms)))
  const known = hits.map(h => h.some(Boolean))
  const missing = tokens.filter((_, i) => !known[i])
  const total = known.filter(Boolean).length
  const results = topics.length && !total ? [] : index.map((e, k) => {
    let score = 0, matched = 0
    hits.forEach(h => { if (h[k]) { matched++; score += h[k] * Math.log(1 + index.length / h.filter(Boolean).length) } })
    return { ...e, score: score * e.weight * (total ? (matched / total) ** 2 : 0) }
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score)
  const top = results[0]?.score || 0
  return { results: results.filter(r => r.score > top * .3).slice(0, 5), topics, missing }
}

const searchBox = document.getElementById('search'), searchInput = document.getElementById('search-input')
const searchStatus = document.getElementById('search-status'), searchList = document.getElementById('search-results')
const SUGGESTIONS = ['RAG', 'PyTorch', 'evaluation', 'healthcare', 'when do you graduate?']

function showResults() {
  const query = searchInput.value.trim()
  searchList.replaceChildren(); searchStatus.replaceChildren()
  if (!query) {
    searchStatus.append('Try ')
    SUGGESTIONS.forEach((s, i) => {
      const b = document.createElement('button')
      b.type = 'button'; b.className = 'word'; b.textContent = s
      b.onclick = () => { searchInput.value = s; showResults(); searchInput.focus() }
      searchStatus.append(b, i < SUGGESTIONS.length - 1 ? ', ' : '')
    })
    return
  }
  const { results, topics, missing } = search(query)
  const absent = topics.length ? topics.join(' or ') : missing.length ? '“' + missing.join(' ') + '”' : ''
  if (absent) {
    const mail = document.createElement('a')
    mail.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Question from your website') + '&body=' + encodeURIComponent(query)
    mail.textContent = 'Email me your question'
    searchStatus.append((topics.length ? 'This site doesn’t cover ' : 'Nothing here about ') + absent + '. ', mail, results.length ? '. Closest matches:' : '.')
  } else searchStatus.textContent = results.length === 1 ? '1 result' : results.length + ' results'
  for (const r of results) {
    const li = document.createElement('li'), a = document.createElement('a'), title = document.createElement('strong'), text = document.createElement('span'), where = document.createElement('small')
    a.href = r.link[1]
    if (r.link[1] === RESUME) { a.target = '_blank'; a.rel = 'noopener' }
    title.textContent = r.title; text.textContent = r.text; where.textContent = r.link[0] === r.title ? 'Open the project' : r.link[0]
    a.append(title, text, where); li.append(a); searchList.append(li)
  }
}
function openSearch(query = '') {
  searchInput.value = query; showResults()
  if (!searchBox.open) searchBox.showModal()
  searchInput.focus()
}
searchInput.oninput = showResults
searchBox.onkeydown = e => {
  const links = [...searchList.querySelectorAll('a')], i = links.indexOf(document.activeElement)
  if (e.key === 'Enter' && e.target === searchInput) { e.preventDefault(); links[0]?.click() }
  if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); links[Math.min(i + 1, links.length - 1)].focus() }
  if (e.key === 'ArrowUp' && links.length) { e.preventDefault(); i > 0 ? links[i - 1].focus() : searchInput.focus() }
}
searchBox.onclick = e => { if (e.target === searchBox || e.target.closest('#search-results a')) searchBox.close() }
document.getElementById('search-close').onclick = () => searchBox.close()
document.querySelectorAll('[data-search]').forEach(b => b.onclick = () => openSearch())
document.addEventListener('keydown', e => {
  if (e.key === '/' && !searchBox.open && !e.ctrlKey && !e.metaKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); openSearch() }
})
