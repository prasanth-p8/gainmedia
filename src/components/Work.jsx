import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { INSTAGRAM, POSTERS, REELS, SITES } from '../data.js'
import { Arrow, Play } from './Icons.jsx'
import Lightbox from './Lightbox.jsx'

const EASE = [0.22, 1, 0.36, 1]

function Site({ site, drift }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [drift, -drift])
  // The screen lifts open like a laptop lid as it scrolls in.
  const rotateX = useTransform(scrollYProgress, [0, 0.42], reduce ? [0, 0] : [48, 0])
  const scale = useTransform(scrollYProgress, [0, 0.42], reduce ? [1, 1] : [0.86, 1])
  return (
    <div ref={ref} className="site">
      <motion.a href={site.href} target="_blank" rel="noopener" style={{ y, rotateX, scale, transformPerspective: 1100, transformOrigin: '50% 100%' }} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <span className="browser">
          <span className="bar"><i /><i /><i /><b>{site.domain}</b></span>
          <span className="screen">
            <motion.img
              src={site.img}
              width={site.size[0]}
              height={site.size[1]}
              alt={site.alt}
              variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, show: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1, ease: EASE } } }}
            />
          </span>
          <Arrow className="blue" />
        </span>
        <h3>{site.name} <span className="tag">{site.tag}</span></h3>
        <p>{site.text}</p>
      </motion.a>
    </div>
  )
}

function Reels() {
  const [active, setActive] = useState(0)
  return (
    <div className="reels">
      {REELS.map((r, i) => (
        <a
          key={r.href}
          className={i === active ? 'on' : ''}
          href={r.href}
          target="_blank"
          rel="noopener"
          onPointerEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <span className="reel-in" style={{ '--turn': Math.sign(active - i) }}>
            <img src={r.img} alt={r.alt} />
            <Play />
            <span className="cap">
              <h3>{r.name}</h3>
              <p>{r.text}</p>
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}

// Posters start as one pile in the middle and deal out into a row on scroll.
function Poster({ poster, i, progress, onOpen }) {
  const from = 1.5 - i
  const x = useTransform(progress, [0, 1], [`${from * 96}%`, '0%'])
  const rotate = useTransform(progress, [0, 1], [from * -7, 0])
  const rotateY = useTransform(progress, [0, 1], [from * 34, 0])
  return (
    <motion.li style={{ x, rotate, rotateY, transformPerspective: 1000 }}>
      <button onClick={onOpen} aria-label={`Enlarge: ${poster.alt}`}>
        <img src={poster.img} width="564" height="798" alt="" />
      </button>
    </motion.li>
  )
}

export default function Work() {
  const row = useRef(null)
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(null)
  const { scrollYProgress } = useScroll({ target: row, offset: ['start 0.95', 'start 0.4'] })
  const spread = useTransform(scrollYProgress, (v) => (reduce ? 1 : v))

  return (
    <section className="band" id="work">
      <div className="in">
        <h2>Websites we’ve built</h2>
        <div className="sites">
          <Site site={SITES[0]} drift={18} />
          <Site site={SITES[1]} drift={52} />
        </div>

        <h2 className="gap">Reels we’ve made and shared</h2>
        <Reels />

        <h2 className="gap">Posters for Aventure Restopub</h2>
        <p className="sub">Weekend parties, theme nights and food offers for a nightlife spot in White Town, Puducherry.</p>
        <ul className="posters" ref={row}>
          {POSTERS.map((p, i) => (
            <Poster key={p.img} poster={p} i={i} progress={spread} onOpen={() => setOpen(i)} />
          ))}
        </ul>
        <a className="btn b2" href={INSTAGRAM} target="_blank" rel="noopener">More on Instagram</a>
      </div>
      <Lightbox index={open} setIndex={setOpen} />
    </section>
  )
}
