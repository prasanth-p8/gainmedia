import { useEffect, useRef } from 'react'
import { SPIRAL } from '../data.js'

const open = (item) => {
  if (item.href) window.open(item.href, '_blank', 'noopener')
  else document.getElementById(item.to)?.scrollIntoView()
}

/** Loads the 3D scene. Calls onReady when it is drawn, onFail if the device can't run it. */
export default function Spiral({ paused, onReady, onFail }) {
  const host = useRef(null)
  const scene = useRef(null)
  const pausedNow = useRef(paused)

  useEffect(() => {
    pausedNow.current = paused
    scene.current?.setPaused(paused)
  }, [paused])

  useEffect(() => {
    let gone = false
    import('../three/spiral.js')
      .then(({ createSpiral }) => !gone && createSpiral(host.current, SPIRAL, { onOpen: open, onSlow: onFail }))
      .then((s) => {
        if (!s) return
        if (gone) return s.dispose()
        scene.current = s
        s.setPaused(pausedNow.current)
        onReady()
      })
      .catch(() => !gone && onFail())
    return () => {
      gone = true
      scene.current?.dispose()
      scene.current = null
    }
  }, [])

  return <div className="spiral" ref={host} role="img" aria-label="A spiral of recent work: websites, event photos, reels and posters" />
}
