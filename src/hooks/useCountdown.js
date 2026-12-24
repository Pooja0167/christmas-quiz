import { useEffect, useState } from 'react'

export default function useCountdown(seconds) {
  const [end] = useState(() => Date.now() + seconds * 1000)
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    const id = setInterval(() => {
      setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000)))
    }, 250)
    return () => clearInterval(id)
  }, [end])

  return left
}