export const dayMs = 86_400_000
export const wallDays = 365

export const midnight = (day) => Date.parse(`${day}T00:00:00Z`)
const isoDay = (instant) => new Date(instant).toISOString().slice(0, 10)
export const shiftDay = (day, offset) => isoDay(midnight(day) + offset * dayMs)
export const mondayIndex = (day) => (new Date(midnight(day)).getUTCDay() + 6) % 7
