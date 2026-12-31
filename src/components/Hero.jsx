import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ASK_SERVICES, DECK, REELS } from '../data.js'
import { Play } from './Icons.jsx'
import Spiral from './Spiral.jsx'

const EASE = [0.22, 1, 0.36, 1]
const hasWebGL = (() => {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
})()

const LINES = ['Turning', 'visions into']

// Where a poster sits, by its place in the queue. The top one leaves
// up and to the right, the direction of the arrow in the logo.
function pose(place, count) {
  if (place === 0) return { x: '0%', y: '0%', rotate: -2, scale: 1, opacity: 1 }
  if (place === 1) return { x: '13%', y: '1%', rotate: 5, scale: 0.95, opacity: 1 }
  if (place === 2) return { x: '-13%', y: '2%', rotate: -9, scale: 0.91, opacity: 1 }
  if (place === count - 1) return { x: '75%', y: '-75%', rotate: 16, scale: 1, opacity: 0 }
  return { x: '0%', y: '3%', rotate: 0, scale: 0.86, opacity: 0 }
}

function Deck({ playing, onNext, top }) {
  const count = DECK.length
  return (
    <button className="deck" onClick={onNext} aria-label="Show the next design">
      {DECK.map((d, i) => {
        const place = (i - top + count) % count
        const Card = d.title ? motion.span : motion.img
        const content = d.title
          ? {
              className: `deck-card ${d.tone}`,
              children: (
                <>
                  <span className="deck-label">{d.label}</span>
                  <span className="deck-title">{d.title}</span>
                  <img src={d.img} alt={place === 0 ? d.alt : ''} draggable="false" style={{ objectPosition: d.focus }} />
                </>
              ),
            }
          : { className: 'deck-poster', src: d.img, alt: place === 0 ? d.alt : '', draggable: 'false' }
        return (
          <Card
            key={d.img}
            {...content}
            style={{ zIndex: place === count - 1 ? count + 1 : count - place }}
            initial={{ x: '0%', y: '35%', rotate: 0, scale: 0.9, opacity: 0 }}
            animate={pose(place, count)}
            transition={{ duration: 0.85, ease: EASE, delay: playing ? 0 : 0.15 }}
          />
        )
      })}
    </button>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [top, setTop] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const visible = useInView(ref, { amount: 0.2 })
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const can3d = hasWebGL && !reduce && !failed
  const next = () => setTop((t) => (t + 1) % DECK.length)

  useEffect(() => {
    if (ready || reduce || paused || hover || focus || !visible) return
    const id = setInterval(() => !document.hidden && next(), 3200)
    return () => clearInterval(id)
  }, [ready, reduce, paused, hover, focus, visible])

  // Pointer parallax: the deck and the reel card drift by different amounts.
  const mx = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 })
  const deckX = useTransform(mx, (v) => v * 14)
  const deckY = useTransform(my, (v) => v * 14)
  const reelX = useTransform(mx, (v) => v * -26)
  const reelY = useTransform(my, (v) => v * -26)
  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const reel = REELS[0]

  return (
    <section className="hero-wrap" id="home" ref={ref} onPointerMove={onMove}>
      <div className="hero">
        <div className="hero-copy">
          <h1 aria-label="Turning visions into viral content">
            {LINES.map((line, i) => (
              <span className="line" key={line} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%', rotateX: -80 }}
                  animate={{ y: '0%', rotateX: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="swipe" aria-hidden="true">
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
              />
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.75 }}
              >
                viral content
              </motion.span>
            </span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
          >
            <p>Photography, videography, reels, designs and websites for businesses across South India and beyond.</p>
            <div className="act">
              <a className="btn" href={ASK_SERVICES} target="_blank" rel="noopener">WhatsApp us</a>
              <a className="btn ghost" href="#work">See our work</a>
            </div>
          </motion.div>
        </div>

        <div
          className="stage"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
          onPointerLeave={() => setHover(false)}
          // Stop while a keyboard user is on the posters. The pause button is excluded so Play still works.
          onFocus={(e) => setFocus(e.target.matches(':focus-visible:not(.pause)'))}
          onBlur={() => setFocus(false)}
        >
          {can3d && <Spiral paused={paused || focus} onReady={() => setReady(true)} onFail={() => {
            setFailed(true)
            setReady(false)
          }} />}
          <AnimatePresence>
            {!ready && (
              <motion.div className="flat" key="flat" exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.45 }}>
              <motion.div className="deck-drift" style={{ x: deckX, y: deckY }}>
                <Deck top={top} playing={top > 0} onNext={next} />
              </motion.div>
              <motion.div className="reel-drift" style={{ x: reelX, y: reelY }}>
                <motion.a
                  className="reel-card"
                  href={reel.href}
                  target="_blank"
                  rel="noopener"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18, delay: top ? 0 : 0.9 }}
                >
                  <img src={reel.img} alt={`Watch the reel: ${reel.name}`} width="626" height="374" />
                  <Play />
                </motion.a>
              </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          {!reduce && (
            <button className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the animation' : 'Pause the animation'}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={paused ? 'M8 5v14l11-7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
