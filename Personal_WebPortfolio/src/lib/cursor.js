/*
 * cursor.js — a monochrome crosshair cursor that suits the site.
 *
 *   - a dot that sits exactly on the pointer, and a ring with crosshair ticks that trails it
 *   - over links / buttons / tilt cards the ring opens up and fills with halftone dots
 *   - elements with data-cursor="label" turn the ring into a pill with that label
 *     (e.g. data-cursor="drag" on the ID badge, data-cursor="open" on project cards)
 *   - uses mix-blend-mode: difference, so it inverts whatever is under it in both themes
 *
 * Only on devices with a real mouse; touch screens keep their normal behaviour.
 */

const INTERACTIVE = 'a, button, [role="button"], [data-tilt], [data-cursor], summary, label'

export function initCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

  const el = document.createElement('div')
  el.className = 'cursor is-hidden'
  el.setAttribute('aria-hidden', 'true')
  el.innerHTML = `
    <div class="cursor-ring"><div class="cursor-ring-shape">
      <svg class="cursor-ticks" viewBox="0 0 40 40"><path d="M20 0v6M20 34v6M0 20h6M34 20h6"/></svg>
      <span class="cursor-label"></span>
    </div></div>
    <div class="cursor-dot"></div>`
  document.body.appendChild(el)
  document.documentElement.classList.add('has-cursor')

  const ring = el.querySelector('.cursor-ring')
  const dot = el.querySelector('.cursor-dot')
  const label = el.querySelector('.cursor-label')

  const pos = { x: innerWidth / 2, y: innerHeight / 2 }
  const ringPos = { ...pos }
  let raf = 0
  let current = null

  let lastT = 0
  const loop = (now) => {
    // Time-based easing: the ring keeps the same feel at 30, 60 or 120 fps.
    const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 1 / 60
    lastT = now
    const k = reduced ? 1 : 1 - Math.pow(1 - 0.3, dt * 60)
    ringPos.x += (pos.x - ringPos.x) * k
    ringPos.y += (pos.y - ringPos.y) * k
    // `translate` (not `transform`) so the scale/opacity states never move the cursor.
    ring.style.translate = `${ringPos.x}px ${ringPos.y}px`
    if (Math.abs(pos.x - ringPos.x) + Math.abs(pos.y - ringPos.y) > 0.1) {
      raf = requestAnimationFrame(loop)
    } else {
      raf = 0
      lastT = 0
    }
  }

  const setTarget = (target) => {
    const hit = target instanceof Element ? target.closest(INTERACTIVE) : null
    if (hit === current) return
    current = hit
    // A link or button only gets a label if it asks for one itself (links inside a labelled card
    // stay plain links); anything else inherits the nearest data-cursor.
    const own = hit && hit.matches('a, button')
    const text = (own ? hit.dataset.cursor : hit?.closest('[data-cursor]')?.dataset.cursor) || ''
    el.classList.toggle('is-link', !!hit && !text)
    el.classList.toggle('is-label', !!text)
    label.textContent = text
  }

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    pos.x = e.clientX
    pos.y = e.clientY
    dot.style.translate = `${pos.x}px ${pos.y}px`
    el.classList.remove('is-hidden')
    setTarget(e.target)
    if (!raf) raf = requestAnimationFrame(loop)
  }
  const onDown = () => el.classList.add('is-down')
  const onUp = () => el.classList.remove('is-down')
  const onLeave = () => el.classList.add('is-hidden')
  // Content can change under a still pointer (modal opens, theme switches) — re-check on scroll/click.
  const recheck = () => setTarget(document.elementFromPoint(pos.x, pos.y))

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('scroll', recheck, { passive: true })
  window.addEventListener('click', recheck)
  document.documentElement.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('scroll', recheck)
    window.removeEventListener('click', recheck)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('blur', onLeave)
    document.documentElement.classList.remove('has-cursor')
    el.remove()
  }
}
