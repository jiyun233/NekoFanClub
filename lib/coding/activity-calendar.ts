import { timeZone } from '@/config/coding.mjs'
import { mondayIndex, shiftDay, wallDays } from '@/lib/time/civil-day.mjs'
import type { ActivityData, DailyActivity } from './coding-data'

const dayFormat = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeZone })
const today = () => dayFormat.format(new Date())

function dayCount(source: DailyActivity | undefined, date: string) {
  return source && date >= source.from && date <= source.through ? (source.days[date] ?? 0) : null
}

function activityLevel(total: number) {
  return total === 0 ? 0 : total < 3 ? 1 : total < 6 ? 2 : total < 11 ? 3 : 4
}

export function buildActivityCalendar({ github, codeforces }: ActivityData) {
  const latest = [github?.through, codeforces?.through].filter(Boolean).sort().at(-1)
  if (!latest) return null

  const current = today()
  const end = latest >= current ? latest : current
  const start = shiftDay(end, 1 - wallDays)
  const offset = mondayIndex(start)
  const columns = Math.ceil((offset + wallDays) / 7)
  const days = Array.from({ length: wallDays }, (_, index) => {
    const date = shiftDay(start, index)
    const git = dayCount(github, date)
    const cf = dayCount(codeforces, date)
    return {
      date,
      git,
      cf,
      level: git === null && cf === null ? -1 : activityLevel((git ?? 0) + (cf ?? 0)),
    }
  })
  const months = days.flatMap(({ date }, index) => {
    const day = Number(date.slice(8))
    if (day !== 1 && (index !== 0 || day > 18)) return []
    return [
      {
        date,
        label: `${Number(date.slice(5, 7))}月`,
        column: Math.min(columns - 2, Math.floor((offset + index) / 7)),
      },
    ]
  })

  return { start, end, offset, columns, days, months }
}

export type ActivityCalendarData = NonNullable<ReturnType<typeof buildActivityCalendar>>
