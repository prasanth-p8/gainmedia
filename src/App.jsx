import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Prices from './components/Prices.jsx'
import Work from './components/Work.jsx'
import Reach from './components/Reach.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <Prices />
        <Work />
        <Reach />
      </main>
      <Contact />
    </MotionConfig>
  )
}
