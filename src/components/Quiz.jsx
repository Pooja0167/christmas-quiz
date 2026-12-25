import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import confetti from 'canvas-confetti'
import { questions } from '../data/questions'
import { themes } from '../data/themes'
import useCountdown from '../hooks/useCountdown'
import Buddy from './Buddy'

const kinds = ['santa', 'snowman', 'reindeer', 'elf']

export default function Quiz({ onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const submitted = useRef(false)
  const left = useCountdown(300)
  const current = questions[index]
  const theme = themes[index]
  const done = Object.keys(answers).length

  const submit = useCallback(() => {
    if (submitted.current) return
    submitted.current = true
    onFinish(questions.filter((item, i) => answers[i] === item.answer).length)
  }, [answers, onFinish])

  useEffect(() => {
    if (left === 0) submit()
  }, [left, submit])

  const choose = (i, e) => {
    setAnswers({ ...answers, [index]: i })
    confetti({ particleCount: 30, spread: 60, disableForReducedMotion: true,
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight } })
  }
  const btn = 'cursor-pointer rounded-full px-5 py-2 font-semibold disabled:opacity-40'

  return (
    <motion.section animate={{ backgroundColor: theme.color }}
      className="w-full max-w-4xl rounded-3xl border-4 border-gold p-4 text-snow shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {questions.map((item, n) => (
            <button key={item.q} type="button" onClick={() => setIndex(n)} aria-label={`Question ${n + 1}`}
              className={`h-7 w-7 cursor-pointer rounded-full text-sm font-bold ${answers[n] !== undefined ? 'bg-gold text-pine' : 'bg-snow/20'} ${n === index ? 'ring-2 ring-snow' : ''}`}>
              {n + 1}
            </button>
          ))}
        </div>
        <span className={`text-xl font-bold ${left <= 30 ? 'animate-pulse text-gold' : ''}`}>
          ⏰ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
        </span>
      </div>

      <motion.div key={index} initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }}
        className="my-3 grid items-center gap-4 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col items-center gap-2">
          <Buddy kind={kinds[index % kinds.length]} size={130} />
          <p className="rounded-2xl bg-snow px-3 py-1 text-sm font-semibold text-pine">{theme.say}</p>
        </div>
        <div className="text-left">
          <h2 className="mb-3 text-xl font-bold md:text-2xl">{current.q}</h2>
          <div className="grid grid-cols-2 gap-3">
            {current.options.map((option, i) => (
              <motion.button key={option} type="button" onClick={(e) => choose(i, e)}
                aria-pressed={answers[index] === i}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                whileHover={{ y: -4 }} whileTap={{ scale: 0.92 }}
                className={`cursor-pointer rounded-2xl border-4 p-3 text-left font-semibold ${answers[index] === i ? 'border-snow bg-gold text-pine' : 'border-transparent bg-snow text-pine'}`}>
                <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-full bg-holly text-snow">{'ABCD'[i]}</span>
                {option}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="flex justify-between gap-2">
        <button type="button" className={`${btn} border border-snow`} disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
        <button type="button" className={`${btn} bg-holly`} onClick={submit}>Submit ({done}/10)</button>
        <button type="button" className={`${btn} bg-snow text-pine`} disabled={index === 9} onClick={() => setIndex(index + 1)}>Next</button>
      </div>
    </motion.section>
  )
}