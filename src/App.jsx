import { useState } from 'react'
import Quiz from './components/Quiz'
import Result from './components/Result'
import Portfolio from './components/Portfolio'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [name, setName] = useState('')
  const [score, setScore] = useState(0)

  return (
    <main className="min-h-screen flex flex-col items-center gap-8 bg-pine px-4 py-10 text-center">
      <div className="snow" aria-hidden="true" />

      {screen === 'home' && (
        <>
          <header className="text-snow">
            <p className="text-6xl animate-bounce" aria-hidden="true">🎄</p>
            <h1 className="text-4xl font-bold text-gold">Pooja Prajapati</h1>
            <p>Frontend Developer</p>
          </header>
          <section className="flex flex-col items-center gap-3 text-snow">
            <h2 className="text-2xl font-bold">Christmas Quiz & Gift Challenge 2026</h2>
            <label>
              Your name (optional)
              <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} className="mt-1 block rounded-lg bg-snow px-3 py-2 text-pine" />
            </label>
            <button type="button" onClick={() => setScreen('quiz')} className="rounded-full bg-holly px-8 py-3 font-semibold cursor-pointer hover:scale-105 transition">Start Challenge 🎁</button>
          </section>
          <Portfolio />
        </>
      )}

      {screen === 'quiz' && (
        <Quiz onFinish={(s) => { setScore(s); setScreen('result') }} />
      )}

      {screen === 'result' && (
        <Result name={name.trim() || 'Friend'} score={score} onReplay={() => setScreen('home')} />
      )}
    </main>
  )
}