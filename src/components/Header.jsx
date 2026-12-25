import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import logoWide from '../assets/logo-wide.png'
import { ASK_SERVICES, NAV } from '../data.js'

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        }),
      { rootMargin: '-25% 0px -70% 0px' },
    )
    ;['home', ...NAV.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <nav aria-label="Main">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          <img src={logoWide} alt="Gain Media home" width="480" height="265" />
        </a>
        <div className="links">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              {label}
              {active === id && <motion.span className="mark" layoutId="mark" />}
            </a>
          ))}
        </div>
        <a className={`btn small ${active === 'home' || !active ? 'at-hero' : ''}`} href={ASK_SERVICES} target="_blank" rel="noopener">WhatsApp us</a>
        <button
          className={`burger ${open ? 'open' : ''}`}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  )
}
