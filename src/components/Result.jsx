import { useState } from 'react'
import { getGift } from '../data/gifts'
import { downloadGift } from '../utils/certificate'

export default function Result({ name, score, onReplay }) {
  const [open, setOpen] = useState(false)
  const gift = getGift(score)
  const share = `I scored ${score}/10 in the Christmas Quiz! 🎄 Try it: ${window.location.href}`
  const btn = 'rounded-full px-6 py-3 font-semibold cursor-pointer'

  return (
    <section className="flex flex-col items-center gap-4 text-snow">
      <h2 className="text-3xl font-bold text-gold">Well done, {name}!</h2>
      <p className="text-xl">Score: {score}/10 ({score * 10}%)</p>

      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="text-8xl animate-bounce cursor-pointer" aria-label="Open your gift">🎁</button>
      ) : (
        <div className="pop rounded-2xl border-4 border-gold bg-snow p-6 text-pine">
          <p className="text-6xl">{gift.emoji}</p>
          <h3 className="text-xl font-bold">{gift.title}</h3>
          <p>{gift.msg}</p>
          <button type="button" className={`${btn} mt-3 bg-pine text-snow`} onClick={() => downloadGift({ name, score, gift })}>
            {gift.title.includes('Certificate') ? 'Download Certificate' : 'Download Gift'}
          </button>
        </div>
      )}

      <a className={`${btn} bg-green-600`} href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
      <button type="button" className={`${btn} bg-holly`} onClick={onReplay}>Play Again</button>
    </section>
  )
}