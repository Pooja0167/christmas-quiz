import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { questions } from '../data/questions'
import useCountdown from '../hooks/useCountdown'

const videos = ['/videos/snow.mp4', '/videos/tree.mp4', '/videos/gifts.mp4']

export default function Quiz({ onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [videoOn, setVideoOn] = useState(true)
  const submitted = useRef(false)
  const left = useCountdown(300)
  const current = questions[index]
  const isLast = index === questions.length - 1
  const src = videos[index % videos.length]

  const submit = useCallback(() => {
    if (submitted.current) return
    submitted.current = true
    onFinish(questions.filter((item, i) => answers[i] === item.answer).length)
  }, [answers, onFinish])

  useEffect(() => {
    if (left === 0) submit()
  }, [left, submit])

  const btn = 'rounded-full px-6 py-2 font-semibold cursor-pointer disabled:opacity-40'

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-gold text-left text-snow">
        {videoOn && (
          <video key={src} src={src} autoPlay muted loop playsInline aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-pine/75" />

        <div className="relative p-5 md:p-8">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">🎅 {index + 1}/{questions.length}</span>
            <motion.div className="relative grid h-16 w-16 place-items-center"
              animate={left <= 30 ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ repeat: left <= 30 ? Infinity : 0, duration: 1 }}>
              <svg viewBox="0 0 60 60" className="absolute -rotate-90" aria-hidden="true">
                <circle cx="30" cy="30" r="26" fill="none" strokeWidth="5"
                  stroke={left <= 30 ? '#B3202A' : '#D4AF37'}
                  strokeDasharray="163.4" strokeDashoffset={163.4 * (1 - left / 300)} />
              </svg>
              <span className="text-sm font-bold">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            <motion.fieldset key={index} className="mt-4"
              initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }}>
              <legend className="mb-4 text-xl font-bold md:text-2xl">{current.q}</legend>
              {current.options.map((option, i) => (
                <motion.label key={option} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="mb-3 flex cursor-pointer gap-3 rounded-xl bg-snow p-3 text-pine has-checked:bg-gold">
                  <input type="radio" name={`q${index}`} checked={answers[index] === i}
                    onChange={() => setAnswers({ ...answers, [index]: i })} />
                  {option}
                </motion.label>
              ))}
            </motion.fieldset>
          </AnimatePresence>

          <div className="mt-2 flex flex-wrap justify-between gap-2">
            <button type="button" className={`${btn} border border-snow`} disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
            <button type="button" className={`${btn} underline`} onClick={() => setVideoOn(!videoOn)}>{videoOn ? 'Video off' : 'Video on'}</button>
            <button type="button" className={`${btn} bg-holly`} onClick={() => (isLast ? submit() : setIndex(index + 1))}>
              {isLast ? 'Submit Quiz' : 'Next'}
            </button>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}