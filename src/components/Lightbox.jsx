import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { POSTERS } from '../data.js'

export default function Lightbox({ index, setIndex }) {
  const ref = useRef(null)
  const isOpen = index !== null

  useEffect(() => {
    const d = ref.current
    if (isOpen && !d.open) d.showModal()
    if (!isOpen && d.open) d.close()
  }, [isOpen])

  const go = (step) => setIndex((index + step + POSTERS.length) % POSTERS.length)
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Poster"
      onClose={() => setIndex(null)}
      onKeyDown={onKey}
      onClick={(e) => e.target === ref.current && setIndex(null)}
    >
      {isOpen && (
        <>
          <motion.img
            key={index}
            src={POSTERS[index].img}
            alt={POSTERS[index].alt}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="lb-bar">
            <button onClick={() => go(-1)}>Previous</button>
            <button onClick={() => go(1)}>Next</button>
            <button onClick={() => setIndex(null)}>Close</button>
          </div>
        </>
      )}
    </dialog>
  )
}
