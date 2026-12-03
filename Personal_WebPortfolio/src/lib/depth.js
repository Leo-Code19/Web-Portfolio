/*
 * depth.js — the site's 3D layer, in plain JS (no three.js / no extra dependencies).
 *
 *   initTilt()            any element with [data-tilt] leans toward the pointer in 3D.
 *                         Sets --rx/--ry (deg), --tx/--ty (-1..1) and --gx/--gy (% for the glare).
 *                         Optional data-tilt="8" sets the max angle in degrees (default 7).
 *   initScrollReveal()    cards and rows swing up in 3D as they scroll into view.
 *   createDotField()      a halftone dot terrain rendered in perspective on a <canvas>.
 *   trackPointer()        writes --hx/--hy (-1..1) on an element while the pointer is over it.
 *
 * Every effect is skipped (or drawn once, still) for prefers-reduced-motion, and the
 * pointer effects are skipped on touch screens.
 */

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

/* ── Tilt ─────────────────────────────────────────────────────── */
export function initTilt(root = document) {
  if (reducedMotion() || !finePointer()) return () => {}

  let current = null
  let frame = 0
  let last = null

  const reset = (el) => {
    el.classList.remove('is-tilting')
    for (const k of ['--rx', '--ry']) el.style.setProperty(k, '0deg')
    for (const k of ['--tx', '--ty']) el.style.setProperty(k, '0')
  }

  const apply = () => {
    frame = 0
    if (!current || !last) return
    const r = current.getBoundingClientRect()
    const px = Math.min(Math.max((last.x - r.left) / r.width, 0), 1)
    const py = Math.min(Math.max((last.y - r.top) / r.height, 0), 1)
    const tx = px * 2 - 1
    const ty = py * 2 - 1
    const max = parseFloat(current.dataset.tilt) || 7
    const s = current.style
    s.setProperty('--rx', `${(-ty * max).toFixed(2)}deg`)
    s.setProperty('--ry', `${(tx * max).toFixed(2)}deg`)
    s.setProperty('--tx', tx.toFixed(3))
    s.setProperty('--ty', ty.toFixed(3))
    s.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    s.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
  }

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    const el = e.target instanceof Element ? e.target.closest('[data-tilt]') : null
    if (el !== current) {
      if (current) reset(current)
      current = el
      if (current) current.classList.add('is-tilting')
    }
    if (!current) return
    last = { x: e.clientX, y: e.clientY }
    if (!frame) frame = requestAnimationFrame(apply)
  }

  const onLeave = () => {
    if (current) reset(current)
    current = null
  }

  root.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)
  return () => {
    cancelAnimationFrame(frame)
    root.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('blur', onLeave)
    onLeave()
  }
}

/* ── Pointer position as CSS vars (hero) ─────────────────────── */
export function trackPointer(el) {
  if (!el || reducedMotion() || !finePointer()) return () => {}
  let frame = 0
  let last = null
  const apply = () => {
    frame = 0
    const r = el.getBoundingClientRect()
    const x = ((last.x - r.left) / r.width) * 2 - 1
    const y = ((last.y - r.top) / r.height) * 2 - 1
    el.style.setProperty('--hx', Math.max(-1, Math.min(1, x)).toFixed(3))
    el.style.setProperty('--hy', Math.max(-1, Math.min(1, y)).toFixed(3))
  }
  const onMove = (e) => {
    last = { x: e.clientX, y: e.clientY }
    if (!frame) frame = requestAnimationFrame(apply)
  }
  const onLeave = () => {
    el.style.setProperty('--hx', '0')
    el.style.setProperty('--hy', '0')
  }
  el.addEventListener('pointermove', onMove, { passive: true })
  el.addEventListener('pointerleave', onLeave)
  return () => {
    cancelAnimationFrame(frame)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
  }
}

/* ── Scroll reveal (3D swing-up) ─────────────────────────────── */
export function initScrollReveal(selector, root = document) {
  const els = [...root.querySelectorAll(selector)]
  if (!els.length || reducedMotion() || !('IntersectionObserver' in window)) return () => {}

  // Stagger siblings that enter together.
  for (const el of els) {
    const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
    el.style.setProperty('--i', String(Math.min(i, 6)))
    // Anything already on screen at load stays put — only content below the fold animates in.
    const r = el.getBoundingClientRect()
    if (r.top < innerHeight * 0.92) continue
    el.classList.add('pop-3d')
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('pop-3d--in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  )
  for (const el of els) if (el.classList.contains('pop-3d')) io.observe(el)
  return () => io.disconnect()
}

/* ── Halftone dot terrain ────────────────────────────────────── */
export function createDotField(canvas, { pointerTarget = canvas, cols = 84, rows = 44, horizon: horizonAt = 0.08 } = {}) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const still = reducedMotion()
  let w = 0
  let h = 0
  let dpr = 1
  let raf = 0
  let running = false
  let visible = true
  let t0 = performance.now()
  let ink = '10,10,10'

  // Pointer, eased so the field drifts rather than snaps.
  const target = { x: 0, y: 0 }
  const mouse = { x: 0, y: 0 }

  const readInk = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#0a0a0a'
    const m = v.match(/^#([0-9a-f]{6})$/i)
    if (m) {
      const n = parseInt(m[1], 16)
      ink = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
    }
    if (still) draw(0)
  }

  const resize = () => {
    const r = canvas.getBoundingClientRect()
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = Math.max(1, r.width)
    h = Math.max(1, r.height)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (still) draw(0)
  }

  // A floor of dots in front of a pinhole camera: x across, z away from the camera.
  const X = 4.2
  const Z0 = 1.15
  const Z1 = 7.5
  const pts = []
  for (let j = 0; j < rows; j++) {
    // Rows bunch up toward the horizon so the spacing reads as perspective, not a flat grid.
    const z = Z0 + (Z1 - Z0) * Math.pow(j / (rows - 1), 1.15)
    for (let i = 0; i < cols; i++) pts.push([(i / (cols - 1) - 0.5) * 2 * X, z])
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h)
    const dark = document.documentElement.classList.contains('dark')
    const f = Math.max(w, h) * 0.42
    const camX = mouse.x * 0.45 // pointer slides the camera sideways…
    const camY = 0.95 - mouse.y * 0.18 // …and up/down
    const horizon = h * (horizonAt + mouse.y * 0.03)
    const cx = w * 0.5
    const baseA = dark ? 0.6 : 0.8

    for (const [px, z] of pts) {
      const wave =
        Math.sin(px * 1.3 + t * 0.9) * 0.1 +
        Math.cos(z * 1.7 - t * 0.75) * 0.08 +
        Math.sin((px - z) * 0.9 + t * 0.45) * 0.06
      const inv = f / z
      const sx = cx + (px - camX) * inv
      const sy = horizon + (camY - wave) * inv
      if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue

      // Halftone: crests get bigger, darker dots; distance shrinks and fades them.
      const crest = (wave + 0.24) / 0.48 // ~0..1
      const near = Math.min(1, 2.2 / z)
      const r = (0.45 + crest * 1.25) * (0.35 + near * 0.9)
      const a = baseA * (0.25 + near * 0.75) * (0.35 + crest * 0.65)
      ctx.fillStyle = `rgba(${ink},${a.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(sx, sy, r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const loop = (now) => {
    raf = 0
    if (!running) return
    mouse.x += (target.x - mouse.x) * 0.06
    mouse.y += (target.y - mouse.y) * 0.06
    draw((now - t0) / 1000)
    raf = requestAnimationFrame(loop)
  }
  const start = () => {
    if (still || running || !visible || document.hidden) return
    running = true
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
    raf = 0
  }

  const onMove = (e) => {
    const r = pointerTarget.getBoundingClientRect()
    target.x = ((e.clientX - r.left) / r.width) * 2 - 1
    target.y = ((e.clientY - r.top) / r.height) * 2 - 1
  }
  const onLeave = () => {
    target.x = 0
    target.y = 0
  }
  const onVis = () => (document.hidden ? stop() : start())

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    visible ? start() : stop()
  })
  io.observe(canvas)
  const mo = new MutationObserver(readInk)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] })
  if (finePointer() && !still) {
    pointerTarget.addEventListener('pointermove', onMove, { passive: true })
    pointerTarget.addEventListener('pointerleave', onLeave)
  }
  document.addEventListener('visibilitychange', onVis)

  resize()
  readInk()
  start()

  return () => {
    stop()
    ro.disconnect()
    io.disconnect()
    mo.disconnect()
    pointerTarget.removeEventListener('pointermove', onMove)
    pointerTarget.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', onVis)
  }
}
