// The dot pictures. The same dots form every picture, so one can flow into the next.
const COUNT = 3384 // three for each of the 1,128 facts
const GOLD = [255, 179, 0], AMBER = [247, 135, 0], SUN = [255, 208, 39], BROWN = [140, 74, 11], DARK = [84, 46, 12], SAND = [217, 207, 186]
const WARM = [GOLD, GOLD, AMBER, SUN, BROWN]
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const { sin, cos, PI, sqrt, floor } = Math

// Repeatable random numbers, so a picture looks the same on every visit.
function random(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647 }
const gaussian = rnd => Math.min(2.6, sqrt(-2 * Math.log(rnd() || .5))) * cos(2 * PI * rnd())
const pick = (rnd, list) => list[floor(rnd() * list.length)]
const size = rnd => .75 + 1.7 * rnd() ** 2
const shade = rnd => .5 + .5 * rnd()

// Give nearby dots nearby places in the next picture, so they travel together.
function arrange(dots, by = d => d) {
  const strips = 58, per = Math.ceil(dots.length / strips)
  const sorted = [...dots].sort((a, b) => by(a)[0] - by(b)[0])
  const out = []
  for (let s = 0; s < strips; s++) out.push(...sorted.slice(s * per, (s + 1) * per).sort((a, b) => by(a)[1] - by(b)[1]))
  return out
}
// A round puff of dots.
function puff(rnd, x, y, radius, color, alpha, dot = 1) {
  const a = rnd() * 2 * PI, r = radius * rnd() ** .62
  return [x + r * cos(a), y + r * sin(a), (.8 + 1.2 * rnd()) * dot, color, alpha ?? .62 + .38 * rnd()]
}
function hundreds(seed, counts, on, off) {
  const rnd = random(seed)
  return Array.from({ length: COUNT }, (_, i) => {
    const n = i % 200, side = floor(n / 100), k = n % 100, lit = k < counts[side]
    return puff(rnd, 14 + side * 262 + (k % 10) * 21.5, 112 + floor(k / 10) * 21.5, 6.2, lit ? pick(rnd, on) : off, lit ? undefined : .8, 1.45)
  })
}
function clouds(seed, list) {
  const rnd = random(seed), total = list.reduce((s, c) => s + c[4], 0), dots = []
  list.forEach(([x, y, w, h, share, color, tilt = 0], j) => {
    const n = j === list.length - 1 ? COUNT - dots.length : Math.round(COUNT * share / total)
    for (let i = 0; i < n; i++) {
      const u = gaussian(rnd) * w, v = gaussian(rnd) * h
      dots.push([x + u * cos(tilt) - v * sin(tilt), y + u * sin(tilt) + v * cos(tilt), size(rnd), rnd() < .82 ? color : pick(rnd, WARM), shade(rnd)])
    }
  })
  return dots
}
function along(seed, lines, spread) {
  const rnd = random(seed), lengths = lines.map(([x, y, a, b]) => Math.hypot(a - x, b - y)), total = lengths.reduce((s, v) => s + v, 0)
  return Array.from({ length: COUNT }, () => {
    let at = rnd() * total, j = 0
    while (at > lengths[j] && j < lines.length - 1) at -= lengths[j++]
    const [x, y, a, b] = lines[j], t = at / lengths[j]
    return [x + (a - x) * t + gaussian(rnd) * spread, y + (b - y) * t + gaussian(rnd) * spread, size(rnd), pick(rnd, WARM), shade(rnd)]
  })
}

// 1,128 facts as a sunflower. The ones that survive stay bright in the middle.
const factPlaces = (() => {
  const rnd = random(31)
  const all = Array.from({ length: COUNT }, (_, i) => {
    const rank = i % 1128, r = 5.05 * sqrt(rank + .5), a = rank * 2.39996
    return { rank, extra: i >= 1128, a, r, color: pick(rnd, [GOLD, GOLD, SUN, AMBER]), at: [240 + r * cos(a), 180 + r * sin(a)] }
  })
  return arrange(all, d => d.at)
})()
const FACT_STEPS = [
  [100, 'All 1,128 facts are here.'],
  [64.2, '64.2% of the facts are left after one summary.'],
  [60.5, '60.5% are left after ten summaries of up to 200 words.'],
  [19.9, '19.9% are left when the limit drops step by step to 40 words.']]
function facts(step) {
  const left = Math.round(1128 * FACT_STEPS[step][0] / 100)
  return {
    dots: factPlaces.map(d => {
      const kept = d.rank < left
      return [d.at[0], d.at[1], d.extra ? 0 : kept ? 3.7 : 1.7, kept ? d.color : SAND, kept ? .97 : .95]
    }),
    labels: [], caption: FACT_STEPS[step][1]
  }
}

const label = (x, y, text, px = 16, align = 'left', bold = false) => ({ x, y, text, px, align, bold })
const pill = (x, y, text) => ({ x, y, text, px: 15, align: 'center', bold: true, pill: true })

const scenes = {
  facts0: () => facts(0), facts1: () => facts(1), facts2: () => facts(2), facts3: () => facts(3),
  faq: () => ({
    dots: hundreds(5, [95, 70], WARM, SAND),
    labels: [label(4, 40, '95%', 36, 'left', true), label(4, 72, 'My pipeline'), label(266, 40, '70%', 36, 'left', true), label(266, 72, 'Nearest-neighbor search')],
    caption: 'Citations that were valid, out of 100. I checked them by hand on four test clusters, and these are the averages.'
  }),
  abstain: () => ({
    dots: hundreds(6, [76, 6], [DARK, DARK, BROWN], GOLD).map(d => d[3] === GOLD ? [d[0], d[1], d[2], GOLD, .8] : d),
    labels: [label(4, 40, '76 refused', 30, 'left', true), label(4, 72, 'Persona prompt'), label(266, 40, '6 refused', 30, 'left', true), label(266, 72, 'My soft prompt')],
    caption: 'Out of 100 answerable medical questions, how many each method wrongly refused (dark). Both caught at least 96% of the unanswerable ones. Average of five models, 3B to 8B.'
  }),
  half() {
    const rows = [['Events', 8], ['Names', 7], ['Causes', 7], ['Numbers', 6], ['Relations', 5], ['Places', 4], ['Quotations', 4], ['Dates and times', 3]], rnd = random(8)
    return {
      dots: Array.from({ length: COUNT }, (_, i) => {
        const k = i % 80, row = floor(k / 10), round = k % 10 + 1, lit = round < rows[row][1]
        return puff(rnd, 164 + (round - 1) * 33, 52 + row * 41, 10.5, lit ? pick(rnd, WARM) : SAND, lit ? undefined : .75, 1.3)
      }),
      labels: [label(152, 20, 'Round 1', 15), label(473, 20, '10', 15, 'right'), ...rows.map(([name], j) => label(2, 58 + j * 41, name))],
      caption: 'Bright means more than half of those facts were still there. GPT-4.1 mini, with the word limit shrinking from 200 to 40 over ten rounds.'
    }
  },
  retrieval() {
    const rnd = random(19), hubs = [[130, 115, 48], [335, 170, 54], [190, 265, 42], [392, 285, 30], [330, 62, 26], [75, 222, 28]], q = [306, 158]
    const dots = Array.from({ length: COUNT }, (_, i) => {
      if (i < 240) return puff(rnd, ...[0, 1, 2, 3, 4, 5].map(k => [q[0] + 34 * cos(k * PI / 3 + .3), q[1] + 34 * sin(k * PI / 3 + .3)])[i % 6], 9, pick(rnd, WARM), 1)
      if (i < 330) return puff(rnd, ...q, 9, DARK, 1)
      const [x, y, s] = hubs[floor(rnd() ** 1.3 * 6)]
      return [x + gaussian(rnd) * s, y + gaussian(rnd) * s, size(rnd) * .8, SAND, .55 + .4 * rnd()]
    })
    return { dots, labels: [], caption: 'A question (dark) brings back only its closest matches (gold) from about 5,000 stored vectors. The positions are drawn for illustration.' }
  },
  books() {
    const rnd = random(61), spines = [], shelves = [112, 226, 340]
    shelves.forEach(base => {
      for (let at = 14; at < 452;) { const w = 16 + rnd() * 13; spines.push([at, base - 4, Math.min(w, 466 - at), 56 + rnd() * 30]); at += w + 5 }
    })
    const picked = floor(spines.length / 2), order = spines.map((_, i) => i).filter(i => i !== picked).sort((a, b) => sin(a * 91.7) - sin(b * 91.7))
    const near = new Set(order.slice(0, 5)), far = new Set(order.slice(5, 14))
    const area = spines.map(s => s[2] * s[3]), total = area.reduce((s, v) => s + v, 0), ends = []
    area.reduce((s, v) => (ends.push(s + v), s + v), 0)
    const dots = Array.from({ length: COUNT }, (_, i) => {
      if (i < 420) return [6 + rnd() * 468, shelves[i % 3] + rnd() * 5, size(rnd), BROWN, shade(rnd)]
      const at = (i - 420 + .5) / (COUNT - 420) * total, j = ends.findIndex(e => at < e), [x, base, w, h] = spines[j]
      const color = j === picked ? DARK : near.has(j) ? GOLD : far.has(j) ? AMBER : SAND
      return [x + rnd() * w, base - rnd() * h, 1.1 + 1.3 * rnd(), color, color === SAND ? .8 : .7 + .3 * rnd()]
    })
    return { dots, labels: [], caption: 'Start from one book (dark), find the similar ones (gold), then the books similar to those (orange). Drawn for illustration.' }
  },
  clinical() {
    const rnd = random(23), R = 158
    const dots = Array.from({ length: COUNT }, (_, i) => {
      if (i < 1300) { const a = rnd() * 2 * PI, r = R + gaussian(rnd) * 4; return [240 + r * cos(a), 180 + r * sin(a), size(rnd), pick(rnd, WARM), shade(rnd)] }
      if (i < 1900) { const a = i % 12 * PI / 6; return puff(rnd, 240 + (R - 20) * cos(a), 180 + (R - 20) * sin(a), 5.5, BROWN) }
      if (i < 2000) return puff(rnd, 240, 180, 7, DARK, 1)
      const a = -PI / 6 + rnd() * PI / 6, r = 20 + (R - 58) * sqrt(rnd())
      return [240 + r * cos(a), 180 + r * sin(a), size(rnd), pick(rnd, [GOLD, SUN, AMBER]), shade(rnd)]
    })
    return { dots, labels: [label(228, 238, 'About one hour', 21, 'center', true)], caption: 'The gap we found between something happening to a patient and it being recorded.' }
  },
  lift() {
    // Passenger elevators in each 2 ft/s of speed. The last bar is everything from 20 up.
    const bins = [1768, 2152, 2582, 481, 888, 1127, 247, 6, 284, 0, 231], rnd = random(29), total = 9766, dots = [], ends = []
    bins.reduce((s, v) => (ends.push(s + v), s + v), 0)
    for (let i = 0; i < COUNT; i++) {
      const at = (i + .5) / COUNT * total, b = ends.findIndex(e => at < e), h = bins[b] / 2582 * 262
      dots.push([5 + b * 43.4 + rnd() * 34, 306 - rnd() * h, .8 + 1.2 * rnd(), b === 3 ? BROWN : pick(rnd, [GOLD, GOLD, AMBER, SUN]), shade(rnd)])
    }
    return {
      dots, labels: [...[0, 2, 4, 6, 8, 10].map(b => label(5 + b * 43.4, 330, b === 10 ? '20+' : String(b * 2), 15)), label(5, 354, 'Feet per second', 15), label(137, 176, 'Average 6.1', 15, 'left', true)],
      caption: 'How fast 9,766 passenger elevators in Manhattan travel. The average was the predictor’s first guess.'
    }
  },
  places: () => ({
    dots: clouds(37, [[96, 288, 36, 27, 1, SUN], [244, 184, 38, 29, 1, AMBER], [388, 78, 38, 29, 1, GOLD]]),
    paths: [[96, 288, 244, 184], [244, 184, 388, 78]],
    labels: [pill(96, 288, 'Vellore, 2024'), pill(244, 184, 'Ahmedabad, 2025'), pill(388, 78, 'Philadelphia, now')],
    caption: 'My degree, landslide paper and elevator patent work in Vellore, an AI internship in Ahmedabad, and now Penn.'
  }),
  paper: () => ({
    dots: along(41, [[130, 20, 290, 20], [290, 20, 350, 80], [350, 80, 350, 340], [350, 340, 130, 340], [130, 340, 130, 20], [290, 20, 290, 80], [290, 80, 350, 80], [170, 130, 310, 130], [170, 172, 310, 172], [170, 214, 310, 214], [170, 256, 310, 256], [170, 298, 250, 298]], 3.4),
    labels: [], caption: ''
  }),
  skills() {
    const spots = [[92, 84, 34, 24, -.3], [338, 78, 46, 30, .35], [240, 186, 40, 28, .1], [104, 284, 44, 30, -.25], [376, 280, 42, 28, .3]], colors = [SUN, GOLD, AMBER, BROWN, GOLD]
    const groups = Object.entries(typeof skills === 'object' ? skills : {})
    return {
      dots: clouds(43, spots.map(([x, y, w, h, tilt], j) => [x, y, w, h, groups[j]?.[1].length || 1, colors[j], tilt])),
      labels: groups.map(([name], j) => pill(spots[j][0], spots[j][1], name)), caption: ''
    }
  },
  envelope: () => ({
    dots: along(47, [[34, 52, 446, 52], [34, 52, 34, 312], [34, 312, 446, 312], [446, 312, 446, 52], [34, 52, 240, 206], [240, 206, 446, 52], [34, 312, 176, 158], [446, 312, 304, 158]], 4.6),
    labels: [], caption: ''
  }),
  cloud: () => ({ dots: clouds(53, [[240, 180, 74, 56, 1, GOLD]]), labels: [], caption: '' })
}
const ready = {}
function sceneFor(key) {
  if (!ready[key]) { ready[key] = scenes[key](); if (!key.startsWith('facts')) ready[key].dots = arrange(ready[key].dots) }
  return ready[key]
}

// A canvas whose dots glide towards whichever picture it is asked to show.
function picture(canvas) {
  const W = 480, H = 360, ctx = canvas.getContext('2d'), rnd = random(3)
  const F = () => new Float32Array(COUNT)
  const x = F(), y = F(), vx = F(), vy = F(), r = F(), red = F(), green = F(), blue = F(), alpha = F()
  const pace = F().map(() => 4 + 2.8 * rnd())
  let scene = null, labels = [], paths = [], next = null, ink = 0, frame = 0, last = 0, started = 0

  function place(s) {
    s.dots.forEach((d, i) => { x[i] = d[0]; y[i] = d[1]; vx[i] = vy[i] = 0; r[i] = d[2];[red[i], green[i], blue[i]] = d[3]; alpha[i] = d[4] })
    labels = s.labels; paths = s.paths || []; next = null; ink = 1
  }
  function draw() {
    if (!canvas.width || !scene) return
    const k = canvas.width / W, css = canvas.clientWidth / W || 1
    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.clearRect(0, 0, W, H)
    for (let i = 0; i < COUNT; i++) {
      if (r[i] < .2) continue
      ctx.globalAlpha = clamp(alpha[i])
      ctx.fillStyle = 'rgb(' + (red[i] | 0) + ',' + (green[i] | 0) + ',' + (blue[i] | 0) + ')'
      ctx.beginPath(); ctx.arc(x[i], y[i], r[i], 0, 6.2832); ctx.fill()
    }
    ctx.globalAlpha = ink
    ctx.strokeStyle = '#9f7731'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 5])
    for (const [a, b, c, d] of paths) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke() }
    ctx.setLineDash([])
    for (const l of labels) {
      // Keep labels readable when the picture is scaled down on a phone.
      const px = Math.max(l.px, Math.min(l.px * 1.2, 13 / css))
      ctx.font = (l.bold ? 700 : 400) + ' ' + px + 'px DM, Arial, sans-serif'; ctx.textAlign = l.align
      if (l.pill) {
        const w = ctx.measureText(l.text).width + 26, h = px + 17
        ctx.fillStyle = '#fffdf7'; ctx.strokeStyle = '#dccfb5'; ctx.lineWidth = 1
        ctx.beginPath(); ctx.roundRect(l.x - w / 2, l.y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke()
      }
      ctx.fillStyle = '#23211c'; ctx.fillText(l.text, l.x, l.pill ? l.y + px * .35 : l.y)
    }
    ctx.globalAlpha = 1
  }
  function step(now) {
    const dt = Math.min(.034, (now - last) / 1000 || .016); last = now
    let moving = false
    const soft = 1 - Math.exp(-5 * dt), dots = scene.dots
    for (let i = 0; i < COUNT; i++) {
      const d = dots[i], w = pace[i], e = Math.exp(-w * dt)
      // A spring that settles without bouncing. It keeps its speed when the target changes.
      const ox = x[i] - d[0], oy = y[i] - d[1], ax = (vx[i] + w * ox) * dt, ay = (vy[i] + w * oy) * dt
      vx[i] = (vx[i] - w * ax) * e; vy[i] = (vy[i] - w * ay) * e
      x[i] = d[0] + (ox + ax) * e; y[i] = d[1] + (oy + ay) * e
      r[i] += (d[2] - r[i]) * soft; alpha[i] += (d[4] - alpha[i]) * soft
      red[i] += (d[3][0] - red[i]) * soft; green[i] += (d[3][1] - green[i]) * soft; blue[i] += (d[3][2] - blue[i]) * soft
      if (!moving && (Math.abs(ox) > .06 || Math.abs(oy) > .06)) moving = true
    }
    if (next) { ink -= dt * 6; if (ink <= 0 && now - started > 380) { labels = next.labels; paths = next.paths || []; next = null; ink = 0 } ink = Math.max(0, ink) }
    else ink = Math.min(1, ink + dt * 3)
    if (moving || next || ink < 1 || now - started < 2000) { draw(); frame = requestAnimationFrame(step) }
    else { place(scene); draw(); frame = 0 }
  }
  function show(key) {
    const s = sceneFor(key)
    if (s === scene) return
    canvas.setAttribute('aria-label', [...s.labels.map(l => l.text), s.caption].filter(Boolean).join('. '))
    const first = !scene
    scene = s
    if (first || calm.matches || !canvas.clientWidth) { cancelAnimationFrame(frame); frame = 0; place(s); return draw() }
    // A small sideways push makes the dots travel in curves.
    s.dots.forEach((d, i) => { const dx = d[0] - x[i], dy = d[1] - y[i], bend = 1.6 + .8 * sin(i * .37); vx[i] -= dy * bend; vy[i] += dx * bend })
    if (s.labels !== labels) next = s
    started = performance.now()
    if (!frame) { last = started; frame = requestAnimationFrame(step) }
  }
  new ResizeObserver(() => {
    if (!canvas.clientWidth) return
    canvas.width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2))
    canvas.height = Math.round(canvas.width * H / W)
    draw()
  }).observe(canvas)
  document.fonts.load('700 16px DM').then(() => document.fonts.ready).then(draw)
  return show
}

// A picture with its caption. It gathers out of a loose cloud the first time it's seen.
function mountFigure(figure, key) {
  const canvas = document.createElement('canvas'), caption = document.createElement('figcaption')
  canvas.setAttribute('role', 'img')
  caption.textContent = sceneFor(key).caption
  figure.replaceChildren(canvas, caption)
  const show = picture(canvas)
  show(calm.matches ? key : 'cloud')
  const seen = new IntersectionObserver(e => { if (e.some(v => v.isIntersecting)) { seen.disconnect(); show(key) } }, { threshold: .35 })
  seen.observe(canvas)
}
