import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const spring = { stiffness: 180, damping: 18 }

/** Card that leans towards the mouse in 3D. */
export default function Tilt({ className = '', max = 9, children }) {
  const reduce = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), spring)
  const rotateY = useSpring(useMotionValue(0), spring)
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max)
    rotateX.set((0.5 - (e.clientY - r.top) / r.height) * 2 * max)
  }
  const leave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }
  return (
    <motion.article className={`tilt ${className}`} style={{ rotateX, rotateY, transformPerspective: 1000 }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.article>
  )
}
