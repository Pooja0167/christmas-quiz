import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const slides = [
  { img: 'santa.jpg', msg: 'The best gift you can give is your time.' },
  { img: 'santa1.jpg', msg: 'Hard days pass. Keep going, one step at a time.' },
  { img: 'santa2.jpg', msg: 'A little kindness can light up someone’s whole day.' },
]

export default function Home({ name, setName, onStart }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setTimeout(() => setI((i + 1) % slides.length), 5000)
    return () => clearTimeout(id)
  }, [i])

  return (
<header className="relative flex h-full w-full flex-col justify-end overflow-hidden text-snow">      <AnimatePresence>
        <motion.img key={i} src={`/characters/${slides[i].img}`} alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: 1.12 }} exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 6 } }} />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      <div className="relative flex flex-col items-center gap-3 p-6 pb-12">
        <h1 className="text-5xl font-bold text-gold md:text-7xl">Pooja Prajapati</h1>
        <p className="text-xl">Frontend Developer · Christmas Quiz 2026</p>
        <motion.p key={i} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="max-w-xl text-2xl italic">
          “{slides[i].msg}”
        </motion.p>
        <div className="flex gap-3">
          {slides.map((s, n) => (
            <button key={s.img} type="button" onClick={() => setI(n)} aria-label={`Photo ${n + 1}`}
              className={`h-4 w-4 cursor-pointer rounded-full ${n === i ? 'bg-gold' : 'bg-snow/50'}`} />
          ))}
        </div>
        <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} aria-label="Your name (optional)"
          placeholder="Your name (optional)" className="rounded-full bg-snow px-5 py-3 text-pine" />
        <motion.button type="button" onClick={onStart} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
          className="cursor-pointer rounded-full bg-holly px-10 py-4 text-xl font-bold">
          Start Challenge 🎁
        </motion.button>
      </div>
    </header>
  )
}