// PretextPreview.jsx — uses @chenglou/pretext to measure note content
// and show a smart preview with accurate line count.
// Pretext does this without touching the DOM (no getBoundingClientRect),
// using pure arithmetic after a one-time canvas measurement pass.
import { useEffect, useRef, useState } from 'react'
import { prepare, layout } from '@chenglou/pretext'

// How many lines to show in the preview before truncating
const PREVIEW_LINES = 2
const FONT = '14px sans-serif'
const LINE_HEIGHT = 20

export default function PretextPreview({ text }) {
  const containerRef = useRef(null)
  const [lineCount, setLineCount] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const content = (text ?? '').trim()
    if (!content) {
      setLineCount(0)
      return
    }

    const prepared = prepare(content, FONT)

    const measure = () => {
        const width = container.offsetWidth
        console.log('width:', width, 'text length:', content.length)  // add this
        if (!width) return
        const { lineCount: total } = layout(prepared, width, LINE_HEIGHT)
        console.log('lineCount:', total)  // add this
        setLineCount(total)
    }

    // Measure after paint to avoid zero-width reads on initial mount.
    const raf = requestAnimationFrame(measure)

    const resizeObserver = new ResizeObserver(() => {
      measure()
    })
    resizeObserver.observe(container)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
    }
  }, [text])

  return (
    <div ref={containerRef} className="pretext-preview">
      <p>{text}</p>
      {lineCount >= PREVIEW_LINES && (
        <span className="pretext-meta">{lineCount} lines total</span>
        )}
    </div>
  )
}