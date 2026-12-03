/*
 * lanyard.js — the hero ID badge hanging from a lanyard, with a little real physics.
 *
 * The badge is a weight on an elastic strap tied above the top of the page:
 *   - gravity pulls it down, the strap pulls it back toward the anchor when stretched
 *   - grab it with the mouse to swing / fling it; tap it on a phone to give it a nudge
 *   - it drops in on its strap when drop() is called (after the intro loader)
 *
 * Markup it expects inside `root` (see Hero.jsx):
 *   svg  .lanyard  > path.lanyard-strap[data-side="-1" | "1"]   (straps, drawn here)
 *   div  .badge-swing                                            (moved + rotated here)
 */

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const G = 2200 // gravity, px/s²
const K = 320 // strap stiffness when stretched, 1/s²
const DAMP_RADIAL = 10 // damping along the strap (kills bouncing)
const DAMP_SWING = 1.4 // damping across it (lets it swing a few times)
const CLIP_Y = -12 // where the strap meets the badge, relative to the badge's top edge
const SPREAD = 30 // half the gap between the two straps at the top

export function createLanyard(root) {
  const swing = root.querySelector('.badge-swing')
  const straps = [...root.querySelectorAll('.lanyard-strap')]
  if (!swing || !straps.length) return { drop() {}, destroy() {} }

  const still = reducedMotion()

  // Geometry (root coordinates, px)
  let cx = 0 // badge centre x
  let topY = -200 // anchor height: just above the top of the page
  let rest = 1 // strap's natural length

  // State: p = clip offset from its resting point, v = velocity, a = badge angle (rad)
  const p = { x: 0, y: 0 }
  const v = { x: 0, y: 0 }
  let a = 0
  let w = 0 // angular velocity
  let spin = 0 // rotateY in deg, follows sideways speed

  let drag = null // { id, gx, gy, tx, ty, lastX, lastT }
  let raf = 0
  let last = 0
  let t = 0
  let visible = true

  const measure = () => {
    const r = root.getBoundingClientRect()
    cx = r.width / 2
    const docTop = r.top + window.scrollY
    topY = -docTop - 40
    const restLen = CLIP_Y - topY
    rest = Math.max(40, restLen - G / K) // so equilibrium lands exactly on p = 0
    render()
  }

  const strapPath = (side) => {
    const ax = cx + side * SPREAD
    const ay = topY
    // Bottom ends sit either side of the clip, turned with the badge.
    const ex = cx + p.x + Math.cos(a) * side * 4
    const ey = CLIP_Y + p.y + Math.sin(a) * side * 4
    const dx = ex - ax
    const dy = ey - ay
    const len = Math.hypot(dx, dy) || 1
    // Slack makes the strap bow outward; sideways speed makes it trail behind.
    const slack = Math.max(0, rest + G / K - len)
    const bow = -side * slack * 0.45 // positive = along the left-hand normal
    const nx = -dy / len
    const ny = dx / len
    const mx = (ax + ex) / 2 + nx * bow - v.x * 0.035
    const my = (ay + ey) / 2 + ny * bow
    return `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
  }

  function render() {
    swing.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${a.toFixed(4)}rad) rotateY(${spin.toFixed(2)}deg)`
    for (const s of straps) s.setAttribute('d', strapPath(Number(s.dataset.side) || 1))
  }

  function step(dt) {
    t += dt
    // Vector from the anchor to the clip
    const px = cx + p.x
    const py = CLIP_Y + p.y
    const dx = px - cx
    const dy = py - topY
    const d = Math.hypot(dx, dy) || 1
    const ux = dx / d
    const uy = dy / d

    if (drag) {
      // Ease toward the pointer so fast flicks don't teleport the badge.
      const k = Math.min(1, dt * 28)
      const mx = (drag.tx - p.x) * k
      const my = (drag.ty - p.y) * k
      p.x += mx
      p.y += my
      v.x += (mx / dt - v.x) * Math.min(1, dt * 20) // smoothed, becomes the fling speed
      v.y += (my / dt - v.y) * Math.min(1, dt * 20)
    } else {
      let ax = 0
      let ay = G
      const stretch = d - rest
      if (stretch > 0) {
        ax -= ux * K * stretch
        ay -= uy * K * stretch
      }
      // Split velocity into along-strap / across-strap and damp them differently.
      const vr = v.x * ux + v.y * uy
      const vtx = v.x - vr * ux
      const vty = v.y - vr * uy
      ax -= vr * ux * DAMP_RADIAL + vtx * DAMP_SWING
      ay -= vr * uy * DAMP_RADIAL + vty * DAMP_SWING
      // A faint breeze so it never looks frozen.
      ax += Math.sin(t * 0.9) * 14 + Math.sin(t * 2.3) * 6

      v.x += ax * dt
      v.y += ay * dt
      p.x += v.x * dt
      p.y += v.y * dt
    }

    // The badge hangs along the strap; swinging sideways adds some lag + wobble.
    const target = Math.max(-1, Math.min(1, -Math.atan2(dx, dy) - v.x * 0.0009))
    w += ((target - a) * 140 - w * 11) * dt
    a += w * dt
    spin += ((Math.max(-38, Math.min(38, v.x * 0.045)) - spin) * Math.min(1, dt * 8))
  }

  const loop = (now) => {
    raf = 0
    if (!visible || document.hidden) return
    const elapsed = Math.min(0.05, (now - (last || now)) / 1000)
    last = now
    // Fixed small steps keep the spring stable.
    const n = Math.max(1, Math.ceil(elapsed / (1 / 240)))
    for (let i = 0; i < n; i++) step(elapsed / n)
    render()
    raf = requestAnimationFrame(loop)
  }
  const start = () => {
    if (still || raf) return
    last = 0
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }

  // Pointer: mouse/pen drag, touch nudge
  const local = (e) => {
    const r = root.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const onDown = (e) => {
    if (still) return
    if (e.pointerType === 'touch') {
      const q = local(e)
      v.x += q.x < cx + p.x ? 420 : -420
      start()
      return
    }
    if (e.button !== 0) return
    e.preventDefault()
    const q = local(e)
    drag = { id: e.pointerId, gx: q.x - p.x, gy: q.y - p.y, tx: p.x, ty: p.y }
    swing.setPointerCapture?.(e.pointerId)
    root.classList.add('is-dragging')
    start()
  }
  const onMove = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const q = local(e)
    let tx = q.x - drag.gx
    let ty = q.y - drag.gy
    // Don't let it be pulled miles away from the strap.
    const dx = cx + tx - cx
    const dy = CLIP_Y + ty - topY
    const d = Math.hypot(dx, dy)
    const max = rest + G / K + 160
    if (d > max) {
      tx = (dx / d) * max
      ty = (dy / d) * max - CLIP_Y + topY
    }
    drag.tx = tx
    drag.ty = ty
  }
  const onUp = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    drag = null
    root.classList.remove('is-dragging')
    // Cap the fling so it can't loop over the top.
    v.x = Math.max(-2600, Math.min(2600, v.x))
    v.y = Math.max(-2600, Math.min(2600, v.y))
  }

  const ro = new ResizeObserver(measure)
  ro.observe(root)
  ro.observe(document.body)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    visible ? start() : stop()
  })
  io.observe(root)
  const onVis = () => (document.hidden ? stop() : start())
  swing.addEventListener('pointerdown', onDown)
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
  window.addEventListener('resize', measure)
  document.addEventListener('visibilitychange', onVis)

  measure()
  start()

  return {
    // Lift the badge above its resting spot and let it fall onto the strap.
    drop() {
      if (still) return
      measure()
      p.x = 46
      p.y = -Math.min(260, rest * 0.9)
      v.x = 0
      v.y = 0
      a = 0.35
      w = 0
      render()
      start()
    },
    destroy() {
      stop()
      ro.disconnect()
      io.disconnect()
      swing.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('resize', measure)
      document.removeEventListener('visibilitychange', onVis)
    },
  }
}
