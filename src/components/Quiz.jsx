import { useCallback, useEffect, useRef, useState } from 'react'
import { questions } from '../data/questions'
import useCountdown from '../hooks/useCountdown'

export default function Quiz({ onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const submitted = useRef(false)
  const left = useCountdown(300)
  const current = questions[index]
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
    <section className="w-full max-w-xl rounded-2xl bg-snow p-6 text-left text-pine">
      <div className="flex justify-between font-bold">
        <span>Question {index + 1}/{questions.length}</span>
        <span>⏰ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </div>
      <progress className="w-full accent-holly" value={index + 1} max={questions.length} />

      <fieldset className="mt-4">
        <legend className="mb-3 text-xl font-bold">{current.q}</legend>
        {current.options.map((option, i) => (
          <label key={`${index}-${i}`} className="mb-2 flex gap-3 rounded-lg border border-pine/30 p-3 cursor-pointer has-checked:border-holly has-checked:bg-gold/20">
            <input type="radio" name={`q${index}`} checked={answers[index] === i}
              onChange={() => setAnswers({ ...answers, [index]: i })} />
            {option}
          </label>
        ))}
      </fieldset>

      <div className="mt-4 flex justify-between">
        <button type="button" className={`${btn} border border-pine`} disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
        <button type="button" className={`${btn} bg-holly text-snow`}
          onClick={() => (isLast ? submit() : setIndex(index + 1))}>
          {isLast ? 'Submit Quiz' : 'Next'}
        </button>
      </div>
    </section>
  )
}