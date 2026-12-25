import { useState } from 'react'
import confetti from 'canvas-confetti'
import { getGift } from '../data/gifts'
import { downloadGift } from '../utils/certificate'

export default function Result({ name, score, onReplay }) {
  const [open, setOpen] = useState(false)
  const gift = getGift(score)
  const share = `I scored ${score}/10 in the Christmas Quiz! 🎄 Play: ${window.location.origin}`
  const btn = 'cursor-pointer rounded-full px-6 py-3 font-semibold'

  return (
    <section className="flex flex-col items-center gap-4 text-snow">
      <h2 className="text-3xl font-bold text-gold">Well done, {name}!</h2>
      <p className="text-2xl">Score: {score}/10 ({score * 10}%)</p>
      {!open ? (
        <button type="button" aria-label="Open your gift" className="animate-bounce cursor-pointer text-8xl"
          onClick={() => { setOpen(true); confetti({ particleCount: 200, spread: 100 }) }}>🎁</button>
      ) : (
        <div className="pop rounded-2xl border-4 border-gold bg-snow p-5 text-pine">
          <p className="text-6xl">{gift.emoji}</p>
          <h3 className="text-xl font-bold">{gift.title}</h3>
          <p>{gift.msg}</p>
          <button type="button" className={`${btn} mt-3 bg-pine text-snow`} onClick={() => downloadGift({ name, score, gift })}>Download</button>
        </div>
      )}
      <a className={`${btn} bg-green-600`} href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
      <button type="button" className={`${btn} bg-holly`} onClick={onReplay}>Play Again</button>
    </section>
  )
}