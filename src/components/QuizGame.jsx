import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import confetti from 'canvas-confetti'
import { questions } from '../data/questions'
import { themes } from '../data/themes'
import useCountdown from '../hooks/useCountdown'
import Buddy from './Buddy'

const kinds = ['santa', 'snowman', 'reindeer', 'elf']

export default function QuizGame({ onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const submitted = useRef(false)
  const left = useCountdown(300)
  const current = questions[index]
  const theme = themes[index]

  const submit = useCallback(() => {
    if (submitted.current) return
    submitted.current = true
    onFinish(questions.filter((item, i) => answers[i] === item.answer).length)
  }, [answers, onFinish])

  useEffect(() => {
    if (left === 0) submit()
  }, [left, submit])

  const choose = (i) => {
    setAnswers({ ...answers, [index]: i })
    confetti({ particleCount: 25, spread: 60, disableForReducedMotion: true })
  }
  const btn = 'cursor-pointer rounded-full px-4 py-2 font-semibold disabled:opacity-40'

  return (
    <motion.section animate={{ backgroundColor: theme.color }}
      className="w-full max-w-4xl rounded-3xl border-4 border-gold p-3 text-snow sm:p-5">
      <p className="text-xl font-bold">Question {index + 1}/10 · ⏰ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-1">
        {questions.map((item, n) => (
          <button key={item.q} type="button" onClick={() => setIndex(n)} aria-label={`Question ${n + 1}`}
            className={`h-7 w-7 cursor-pointer rounded-full text-sm ${answers[n] !== undefined ? 'bg-gold text-pine' : 'bg-snow/20'} ${n === index ? 'ring-2 ring-snow' : ''}`}>
            {n + 1}
          </button>
        ))}
      </div>

      <motion.div key={index} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
        className="my-3 grid items-center gap-3 md:grid-cols-[200px_1fr]">
        <div className="flex flex-col items-center gap-2">
          <Buddy kind={kinds[index % 4]} size={110} />
          <p className="rounded-2xl bg-snow px-3 py-1 text-sm text-pine">{theme.say}</p>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-bold sm:text-2xl">{current.q}</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {current.options.map((option, i) => (
              <motion.button key={option} type="button" onClick={() => choose(i)} aria-pressed={answers[index] === i}
                whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}
                className={`cursor-pointer rounded-2xl p-3 font-semibold text-pine ${answers[index] === i ? 'bg-gold ring-4 ring-snow' : 'bg-snow'}`}>
                {'ABCD'[i]}. {option}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="flex justify-between gap-2">
        <button type="button" className={`${btn} border border-snow`} disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
        <button type="button" className={`${btn} bg-holly`} onClick={submit}>Submit</button>
        <button type="button" className={`${btn} bg-snow text-pine`} disabled={index === 9} onClick={() => setIndex(index + 1)}>Next</button>
      </div>
    </motion.section>
  )
}