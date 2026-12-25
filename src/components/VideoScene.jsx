import { useState } from 'react'

export default function VideoScene({ title, onDone }) {
  const [failed, setFailed] = useState(false)
  return (
    <section className="fixed inset-0 z-50 bg-black text-snow">
      <video src="/videos/tree.mp4" autoPlay muted playsInline
        onEnded={onDone} onError={() => setFailed(true)}
        className="h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3">
        <h2 className="text-3xl font-bold text-gold drop-shadow-lg">{title}</h2>
        {failed && <p role="alert">Video load nahi hua: public/videos/tree.mp4 check karo</p>}
        <button type="button" onClick={onDone} className="cursor-pointer rounded-full bg-holly px-6 py-2 font-semibold">Skip ⏭️</button>
      </div>
    </section>
  )
}