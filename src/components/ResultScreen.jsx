import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import confetti from 'canvas-confetti'
import { getGift } from '../data/gifts'
import { downloadGift } from '../utils/certificate'

const wishes = [
  'May your life be full of health, peace and endless happiness. ✨',
  'May every worry melt like snow and every dream come true. ❄️',
  'May your home always be filled with love and laughter. 🏡',
  'May the coming year bring you success and reasons to smile. 🌟',
]

const celebrate = () =>
  confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, disableForReducedMotion: true })

export default function ResultScreen({ name, score, onReplay }) {
  const [wish, setWish] = useState(0)
  const [open, setOpen] = useState(false)
  const gift = getGift(score)
  const share = `I scored ${score}/10 in the Christmas Quiz! 🎄 Play: ${window.location.origin}`
  const btn = 'cursor-pointer rounded-full px-5 py-2 font-semibold'

  useEffect(() => { celebrate() }, [])

  return (
    <motion.section initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring' }}
      className="flex w-full max-w-md flex-col items-center gap-3 rounded-3xl border-4 border-gold bg-holly p-4 text-snow shadow-2xl">
      <motion.img src="/characters/santa.jpg" alt="Santa and friends celebrating"
        animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        whileTap={{ scale: 1.1 }} onClick={celebrate}
        className="h-48 w-full cursor-pointer rounded-2xl object-cover" />

      <h2 className="text-3xl font-bold text-gold">🎊 Congratulations, {name}! 🎊</h2>
      <p className="text-lg">Thank you for playing. Merry Christmas! 🎄</p>
      <p className="rounded-2xl bg-gold px-5 py-2 text-xl font-bold text-pine">
        Score {score}/10 · Reward ₹{score * 2}
      </p>
      <p className="text-xs">Real reward only for Pooja’s friends, first attempt only.</p>

      <motion.p key={wish} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        aria-live="polite" className="rounded-2xl bg-snow p-3 font-semibold italic text-pine">
        {wishes[wish]}
      </motion.p>
      <button type="button" className={`${btn} bg-pine`}
        onClick={() => { setWish((wish + 1) % wishes.length); celebrate() }}>
        ✨ Another wish for me
      </button>

      {!open ? (
        <motion.button type="button" className={`${btn} bg-gold text-pine`}
          animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 0.6, repeat: Infinity }}
          onClick={() => { setOpen(true); celebrate() }}>
          🎁 Open your gift
        </motion.button>
      ) : (
        <div className="rounded-2xl bg-snow p-3 text-pine">
          <p className="font-bold">{gift.emoji} {gift.title}</p>
          <p>{gift.msg}</p>
          <button type="button" className={`${btn} mt-2 bg-pine text-snow`} onClick={() => downloadGift({ name, score, gift })}>Download</button>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-2">
        <a className={`${btn} bg-green-600`} href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
        <button type="button" className={`${btn} border border-snow`} onClick={onReplay}>Play Again</button>
      </div>
    </motion.section>
  )
}