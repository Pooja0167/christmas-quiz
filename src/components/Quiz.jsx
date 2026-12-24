import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { questions } from '../data/questions'
import { themes } from '../data/themes'
import useCountdown from '../hooks/useCountdown'

export default function Quiz({ onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [taps, setTaps] = useState(0)
  const submitted = useRef(false)
  const left = useCountdown(300)
  const current = questions[index]
  const theme = themes[index]
  const isLast = index === questions.length - 1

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
      <motion.section animate={{ backgroundColor: theme.color }}
        className="w-full max-w-2xl overflow-hidden rounded-3xl border-4 border-gold p-5 text-left text-snow md:p-8">
        <div className="flex justify-between text-lg font-bold">
          <span>Question {index + 1}/{questions.length}</span>
          <span className={left <= 30 ? 'animate-pulse text-gold' : ''}>
            ⏰ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        </div>
        <progress className="w-full accent-gold" value={left} max={300} aria-label="Time left" />

        <AnimatePresence mode="wait">
          <motion.div key={index} exit={{ opacity: 0, x: -80 }}>
            <div className="my-4 text-center">
              <motion.button type="button" aria-label="Tap the character"
                className="cursor-pointer text-8xl"
                initial={theme.from}
                animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: taps * 360 }}
                transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
                onClick={() => setTaps(taps + 1)}>
                {theme.who}
              </motion.button>
              <p className="mx-auto w-fit rounded-2xl bg-snow px-4 py-2 font-semibold text-pine" aria-live="polite">
                {answers[index] === undefined ? theme.say : 'Got it! You can still change your answer ✨'}
              </p>
            </div>

            <fieldset>
              <legend className="mb-4 text-xl font-bold md:text-2xl">{current.q}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {current.options.map((option, i) => (
                  <motion.label key={option}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
                    className="flex cursor-pointer gap-3 rounded-xl bg-snow p-3 text-pine has-checked:bg-gold">
                    <input type="radio" name={`q${index}`} checked={answers[index] === i}
                      onChange={() => setAnswers({ ...answers, [index]: i })} />
                    {option}
                  </motion.label>
                ))}
              </div>
            </fieldset>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex justify-between">
          <button type="button" className={`${btn} border border-snow`} disabled={index === 0}
            onClick={() => { setIndex(index - 1); setTaps(0) }}>Back</button>
          <button type="button" className={`${btn} bg-snow text-pine`}
            onClick={() => { if (isLast) submit(); else { setIndex(index + 1); setTaps(0) } }}>
            {isLast ? 'Submit Quiz' : 'Next'}
          </button>
        </div>
      </motion.section>
    </MotionConfig>
  )
}