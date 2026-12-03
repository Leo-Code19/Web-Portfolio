import { useEffect, useRef } from 'react'
import { createDotField } from '../lib/depth.js'

// A halftone dot terrain drawn in 3D perspective — the moving version of the .halftone texture.
// It reacts to the pointer over the nearest `.hero` or `.card` and pauses off-screen.
export default function DotField({ className = '', horizon }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    return createDotField(canvas, { pointerTarget: canvas.closest('.hero, .card') || canvas, horizon })
  }, [horizon])

  return <canvas ref={ref} className={`dotfield ${className}`} aria-hidden="true" />
}
