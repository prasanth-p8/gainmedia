import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ask, TRAVEL_NOTE } from '../data.js'
import Tilt from './Tilt.jsx'

/** Price whose digits roll into place the first time it is seen. */
function Price({ value, note }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()
  return (
    <div className="fig" ref={ref}>
      <small>{note}</small>
      <span className="sr">₹{value}</span>
      <span className="roll" aria-hidden="true">
        ₹
        {[...value].map((ch, i) =>
          /\d/.test(ch) ? (
            <span className="digit" key={i}>
              <span className="ghost-digit">{ch}</span>
              <motion.span
                className="reelstrip"
                initial={false}
                animate={{ y: seen || reduce ? `-${ch * 10}%` : '0%' }}
                transition={{ duration: reduce ? 0 : 1.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
              </motion.span>
            </span>
          ) : (
            <span key={i}>{ch}</span>
          ),
        )}
      </span>
    </div>
  )
}

export default function Prices() {
  return (
    <section className="band" id="prices">
      <div className="in">
        <h2>Big results don’t always need big budgets</h2>
        <div className="pr">
          <Tilt className="lead" max={5}>
            <h3>Business website</h3>
            <Price value="4,999" note="Just" />
            <p>Professional, mobile-friendly and modern. Delivered in 5 days.</p>
            <motion.div
              className="days"
              role="img"
              aria-label="Delivered in 5 days"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.8 }}
              transition={{ staggerChildren: 0.28, delayChildren: 0.5 }}
            >
              {[1, 2, 3, 4, 5].map((d) => (
                <span className="day" key={d}>
                  <span className="track">
                    <motion.i variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.4, delay: 0.3 + d * 0.28 } } }} />
                  </span>
                  Day {d}
                </span>
              ))}
            </motion.div>
            <a className="btn" href={ask('a website for my business')} target="_blank" rel="noopener">Ask for a website</a>
          </Tilt>
          <Tilt>
            <h3>Promotion reel</h3>
            <Price value="2,999" note="Just" />
            <p>For startups, salons, cafés, boutiques and other small businesses.</p>
            <a className="btn b2" href={ask('a promotion reel for my business')} target="_blank" rel="noopener">Ask for a reel</a>
          </Tilt>
          <Tilt>
            <h3>Poster design</h3>
            <Price value="499" note="Starts from" />
            <p>Posters for offers, events, menus and festivals.</p>
            <a className="btn b2" href={ask('a poster design')} target="_blank" rel="noopener">Ask for a design</a>
          </Tilt>
        </div>
        <p className="travel"><b>{TRAVEL_NOTE.title}</b> {TRAVEL_NOTE.text}</p>
      </div>
    </section>
  )
}
