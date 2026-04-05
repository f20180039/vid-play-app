import { useState, useEffect, useCallback } from 'react'

export const useIdle = (timeout = 3000) => {
  const [isIdle, setIsIdle] = useState(false)

  const handleActivity = useCallback(() => {
    setIsIdle(false)
  }, [])

  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const resetTimer = () => {
      setIsIdle(false)
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => setIsIdle(true), timeout)
    }

    const events = ['mousemove', 'mousedown', 'keypress', 'touchstart', 'click']
    events.forEach((event) => window.addEventListener(event, resetTimer))

    resetTimer()

    return () => {
      clearTimeout(timeoutId)
      events.forEach((event) => window.removeEventListener(event, resetTimer))
    }
  }, [timeout])

  return isIdle
}
