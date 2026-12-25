import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import confetti from 'canvas-confetti'

const lines = ['🎅 Santa is checking your answers…', '🧝 Elves are counting your marks…', '🎁 Your gift is being packed…']

export default function CheckingScreen() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((n) => Math.min(n + 1, lines.length - 1)), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative flex min-h-full flex-col items-center justify-center gap-6 overflow-hidden p-4 text-snow">
      {Array.from({ length: 24 }, (_, n) => (
        <motion.span key={n} aria-hidden="true" className="pointer-events-none absolute top-0 text-2xl"
          style={{ left: `${(n * 41) % 100}%` }}
          initial={{ y: -40 }} animate={{ y: '100vh', rotate: 360 }}
          transition={{ duration: 2 + (n % 4), repeat: Infinity, ease: 'linear', delay: (n % 6) * 0.3 }}>
          {['❄️', '🎁', '⭐'][n % 3]}
        </motion.span>
      ))}

      <motion.button type="button" aria-label="Tap Santa" whileTap={{ scale: 0.85 }}
        animate={{ y: [0, -20, 0] }} transition={{ duration: 0.8, repeat: Infinity }}
        onClick={() => confetti({ particleCount: 80, spread: 90, disableForReducedMotion: true })}
        className="relative h-52 w-52 cursor-pointer">
        <motion.span className="absolute -inset-3 rounded-full border-8 border-dashed border-gold"
          animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
        <img src="/characters/santa.jpg" alt="" className="h-full w-full rounded-full object-cover" />
      </motion.button>

      <motion.p key={i} role="status" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="text-2xl font-bold text-gold">{lines[i]}</motion.p>

      <div className="h-4 w-64 overflow-hidden rounded-full bg-snow/20">
        <motion.div className="h-full bg-holly" initial={{ width: '0%' }} animate={{ width: '100%' }}
          transition={{ duration: 3, ease: 'linear' }} />
      </div>
      <p>Tap Santa for a surprise ✨</p>
    </section>
  )
}