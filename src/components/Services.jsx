import { motion } from 'motion/react'
import logo from '../assets/logo-avatar.png'
import { ask, SERVICES } from '../data.js'
import { Arrow } from './Icons.jsx'

const pop = (delay, origin) => ({
  hidden: { opacity: 0, scale: 0.6, originX: origin, originY: 1 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 22, delay } },
})

const typing = {
  hidden: { opacity: 0 },
  show: { opacity: [0, 1, 1, 0], transition: { duration: 1.3, times: [0, 0.12, 0.9, 1], delay: 0.6 } },
}

export default function Services() {
  return (
    <section className="band" id="services">
      <div className="slab">
        <motion.div className="chat" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.7 }}>
          <motion.div className="b them" variants={pop(0, 0)}>
            <svg viewBox="0 0 54 54" aria-hidden="true">
              <circle cx="27" cy="21" r="9" fill="#fff" />
              <path d="M8 54c0-14 8-21 19-21s19 7 19 21z" fill="#fff" />
            </svg>
            <p>What do you do for our brand?</p>
          </motion.div>
          <div className="reply">
            <motion.div className="dots" variants={typing} aria-hidden="true"><i /><i /><i /></motion.div>
            <motion.div className="b us" variants={pop(1.9, 1)}>
              <p>All of this. Tap one to ask us about it.</p>
              <img src={logo} alt="" width="160" height="160" />
            </motion.div>
          </div>
        </motion.div>

        <h2>Services</h2>
        <ul className="sv">
          {SERVICES.map(([name, text]) => (
            <motion.li key={name} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
              <motion.span
                className="rule"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }}
              />
              <a href={ask(`to know more about ${name.toLowerCase()}`)} target="_blank" rel="noopener">
                <h3>{name}</h3>
                <p>{text}</p>
                <Arrow />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
