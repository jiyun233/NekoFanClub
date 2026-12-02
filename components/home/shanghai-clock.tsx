'use client'

import { Group, Text } from '@mantine/core'
import { useClock } from '@/components/home/use-clock'
import { formatHomeClock } from '@/lib/time/local-time'

export function ShanghaiClock() {
  const date = useClock(1000)
  const clock = date ? formatHomeClock(date) : undefined

  return (
    <section id="shanghai-time" aria-label="上海时间" className="home-clock">
      <time className="clock-time" dateTime={clock?.dateTime}>
        {clock?.hoursAndMinutes ?? '--:--'}
        <span className="clock-seconds">
          :
          <span
            className="clock-second-value"
            data-tick={clock ? '' : undefined}
            key={clock?.seconds}
          >
            {clock?.seconds ?? '--'}
          </span>
        </span>
      </time>
      <Group gap={8} className="clock-details">
        <Text component="span" className="clock-date">
          {clock?.calendarDate ?? '----.--.--'}
        </Text>
        {clock && <Text component="span">{clock.weekday}</Text>}
        <Text component="span" className="clock-zone">
          UTC+8
        </Text>
      </Group>
    </section>
  )
}
