import { motion } from 'motion/react'
import { ASK_SERVICES, EMAIL, INSTAGRAM, MAPS, PHONE, PHONE_LABEL } from '../data.js'
import { Arrow } from './Icons.jsx'
import Footer from './Footer.jsx'

const WAYS = [
  ['WhatsApp', PHONE_LABEL, ASK_SERVICES],
  ['Call', PHONE_LABEL, `tel:+${PHONE}`],
  ['Email', EMAIL, `mailto:${EMAIL}`],
  ['Instagram', '@gainmedia3', INSTAGRAM],
]

export default function Contact() {
  return (
    <>
      <section className="band" id="contact">
        <div className="in">
          <h2>Let’s grow your business</h2>
          <p className="sub">Tell us about your business and what you need. We’ll take it from there.</p>
          <motion.div
            className="ways"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {WAYS.map(([label, value, href], i) => (
              <motion.a
                key={label}
                href={href}
                style={{ transformPerspective: 900, transformOrigin: '50% 100%' }}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
                variants={{
                  hidden: { y: 70, rotateX: -65, opacity: 0 },
                  show: { y: 0, rotateX: 0, opacity: 1, transition: { type: 'spring', stiffness: 160, damping: 20, delay: i * 0.1 } },
                }}
              >
                <span>{label}</span>
                <Arrow />
                <b>{value}</b>
              </motion.a>
            ))}
          </motion.div>
          <div className="adr">
            <address>
              <b>Our office</b>
              77-A, First Floor, Mariamman Koil Street,<br />
              Gundu Salai Road, Karamanikuppam,<br />
              Puducherry 605005
            </address>
            <a className="btn" href={MAPS} target="_blank" rel="noopener">Open in Google Maps</a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
