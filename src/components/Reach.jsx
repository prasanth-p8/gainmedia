import { motion } from 'motion/react'
import { ask, ORDER_STEPS, REGIONS, TRAVEL_NOTE } from '../data.js'

const flip = {
  hidden: { opacity: 0, y: 30, rotateX: -70 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { type: 'spring', stiffness: 170, damping: 20 } },
}

export default function Reach() {
  return (
    <section className="band" id="reach">
      <div className="in">
        <h2>Based in Puducherry, working across India</h2>
        <p className="sub">Where is your business? Tap your state to start a WhatsApp chat.</p>
        <motion.ul
          className="regions"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.06 }}
        >
          {REGIONS.map(([name, place]) => (
            <motion.li key={name} variants={flip} style={{ transformPerspective: 700 }}>
              <a href={ask(`to know more about your services. I'm ${place}`)} target="_blank" rel="noopener">{name}</a>
            </motion.li>
          ))}
        </motion.ul>

        <h3 className="how">How it works from any state</h3>
        <ol className="steps">
          {ORDER_STEPS.map(([title, text], i) => (
            <li key={title}>
              <span aria-hidden="true">{i + 1}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="travel"><b>{TRAVEL_NOTE.title}</b> {TRAVEL_NOTE.text}</p>
      </div>
    </section>
  )
}
