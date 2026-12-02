'use client'

import { Group, Progress, SimpleGrid, Text } from '@mantine/core'
import { useClock } from '@/components/home/use-clock'
import { getTimeProgress } from '@/lib/time/local-time'

const periods = [
  { key: 'day', label: '今天' },
  { key: 'week', label: '本周' },
  { key: 'month', label: '本月' },
  { key: 'year', label: '本年' },
] as const

export function TimeProgress() {
  const date = useClock(60_000)
  const progress = date ? getTimeProgress(date) : undefined

  return (
    <SimpleGrid
      role="region"
      id="time-progress"
      aria-label="时间进度"
      aria-busy={!progress || undefined}
      cols={2}
      spacing={{ base: 16, xs: 26 }}
      verticalSpacing={15}
      className="home-progress"
    >
      {periods.map(({ key, label }) => {
        const value = progress ? Math.floor(progress[key] * 10) / 10 : undefined
        return (
          <div className="period" key={key}>
            <Group gap={6} justify="space-between" wrap="nowrap" className="period-label">
              <Text component="span">{label}</Text>
              <Text component="span" className="period-value">
                {value === undefined ? '—' : `${value.toFixed(1)}%`}
              </Text>
            </Group>
            <Progress
              value={value ?? 0}
              size={4}
              radius="xl"
              aria-label={`${label}进度`}
              className="period-track"
            />
          </div>
        )
      })}
    </SimpleGrid>
  )
}
