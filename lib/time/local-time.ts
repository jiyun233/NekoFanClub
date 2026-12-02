import { site } from '@/config/site'
import { dayMs } from './civil-day.mjs'

const partsFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: site.timeZone,
  calendar: 'gregory',
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

const weekdayFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: site.timeZone,
  weekday: 'long',
})

function localParts(date: Date) {
  const parts = Object.fromEntries(
    partsFormatter.formatToParts(date).map(({ type, value }) => [type, value]),
  )
  return {
    year: Number(parts.year),
    month: Number(parts.month) - 1,
    day: Number(parts.day),
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
  }
}

export function formatHomeClock(date: Date) {
  const { hour, minute, second, year, month, day } = localParts(date)
  const calendarDate = [
    year,
    String(month + 1).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('.')

  return {
    hoursAndMinutes: `${hour}:${minute}`,
    seconds: second,
    dateTime: date.toISOString(),
    calendarDate,
    weekday: weekdayFormatter.format(date),
  }
}

export function getTimeProgress(date: Date) {
  const { year, month, day, hour, minute, second } = localParts(date)
  const midnight = Date.UTC(year, month, day)
  const localTime = Date.UTC(year, month, day, Number(hour), Number(minute), Number(second))
  const monday = midnight - ((new Date(midnight).getUTCDay() + 6) % 7) * dayMs
  const percentage = (start: number, end: number) => ((localTime - start) / (end - start)) * 100

  return {
    day: percentage(midnight, midnight + dayMs),
    week: percentage(monday, monday + 7 * dayMs),
    month: percentage(Date.UTC(year, month, 1), Date.UTC(year, month + 1, 1)),
    year: percentage(Date.UTC(year, 0, 1), Date.UTC(year + 1, 0, 1)),
  }
}
