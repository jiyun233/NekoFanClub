'use client'

import { useEffect, useState } from 'react'

export function useClock(interval: number) {
  const [date, setDate] = useState<Date>()

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined

    function tick() {
      clearTimeout(timer)
      if (document.hidden) return
      const now = new Date()
      setDate(now)
      timer = setTimeout(tick, interval - (now.getTime() % interval))
    }

    tick()
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [interval])

  return date
}
