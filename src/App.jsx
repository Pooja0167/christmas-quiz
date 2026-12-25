import { useEffect, useState } from 'react'
import Home from './components/Home'
import QuizGame from './components/QuizGame'
import ResultScreen from './components/ResultScreen'
import VideoScene from './components/VideoScene'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [name, setName] = useState('')
  const [score, setScore] = useState(0)

  useEffect(() => {
    if (screen !== 'wait') return
    const id = setTimeout(() => setScreen('outro'), 3000)
    return () => clearTimeout(id)
  }, [screen])

  const center = 'flex min-h-full items-center justify-center p-3'

  return (
    <main className="h-dvh overflow-y-auto bg-pine text-center">
      {screen === 'home' && <Home name={name} setName={setName} onStart={() => setScreen('intro')} />}
      {screen === 'intro' && <VideoScene title="Get ready! 🎄" onDone={() => setScreen('quiz')} />}
      {screen === 'quiz' && (
        <div className={center}><QuizGame onFinish={(s) => { setScore(s); setScreen('wait') }} /></div>
      )}
      {screen === 'wait' && (
        <div className={center}><p role="status" className="animate-pulse text-2xl font-bold text-gold">Santa is checking your answers… 🎅</p></div>
      )}
      {screen === 'outro' && <VideoScene title="Your gift is coming! 🎁" onDone={() => setScreen('result')} />}
      {screen === 'result' && (
        <div className={center}><ResultScreen name={name.trim() || 'Friend'} score={score} onReplay={() => setScreen('home')} /></div>
      )}
    </main>
  )
}