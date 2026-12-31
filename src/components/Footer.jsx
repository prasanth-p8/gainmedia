import logoWide from '../assets/logo-wide.png'
import { ASK_SERVICES, EMAIL, INSTAGRAM, NAV, PHONE } from '../data.js'

const CONNECT = [
  ['WhatsApp', ASK_SERVICES],
  ['Instagram', INSTAGRAM],
  ['Call us', `tel:+${PHONE}`],
  ['Email us', `mailto:${EMAIL}`],
]

export default function Footer() {
  return (
    <footer>
      <div className="foot">
        <div className="foot-brand">
          <img src={logoWide} alt="Gain Media" width="480" height="265" />
          <p>Turning visions into viral content</p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="foot-col">
          <h3>Connect</h3>
          {CONNECT.map(([label, href]) => (
            <a key={label} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}>{label}</a>
          ))}
        </div>
      </div>
      <div className="copyright">
        <p>© {new Date().getFullYear()} Gain Media. All rights reserved.</p>
        <a className="to-top" href="#home" aria-label="Back to top">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" />
          </svg>
        </a>
      </div>
    </footer>
  )
}
