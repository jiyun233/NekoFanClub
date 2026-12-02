'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Anchor, Group, ScrollArea } from '@mantine/core'
import type { ActivityCalendarData } from '@/lib/coding/activity-calendar'

const weekdays = ['一', '二', '三', '四', '五', '六', '日']
const shades = [0, 1, 2, 3, 4]
const countText = (count: number | null) => count ?? '—'
const countLabel = (count: number | null) => (count === null ? '数据不可用' : `${count} 次提交`)

export function ActivityCalendar({
  calendar,
  profiles,
}: {
  calendar: ActivityCalendarData
  profiles: { github: string; codeforces: string }
}) {
  const { start, end, offset, columns, days, months } = calendar
  const latest = days.length - 1
  const [selected, setSelected] = useState(() => {
    const recent = days.findLastIndex(({ level }) => level > 0)
    return recent >= latest - 6 ? recent : latest
  })
  const [hovered, setHovered] = useState<number>()
  const viewport = useRef<HTMLDivElement>(null)
  const day = days[hovered ?? selected]

  useEffect(() => {
    const view = viewport.current
    if (view) view.scrollLeft = view.scrollWidth
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>, index: number, row: number) {
    let next: number
    switch (event.key) {
      case 'ArrowLeft':
        next = index - 7
        break
      case 'ArrowRight':
        next = index + 7
        break
      case 'ArrowUp':
        next = row > 0 ? index - 1 : index
        break
      case 'ArrowDown':
        next = row < 6 ? index + 1 : index
        break
      case 'Home':
        next = event.ctrlKey || event.metaKey ? 0 : index % 7
        break
      case 'End':
        next =
          event.ctrlKey || event.metaKey ? latest : index + Math.floor((latest - index) / 7) * 7
        break
      default:
        return
    }
    event.preventDefault()
    setHovered(undefined)
    if (next < 0 || next > latest || next === index) return
    const cell = viewport.current?.querySelector<HTMLElement>(`[data-day-index="${next}"]`)
    cell?.focus()
  }

  return (
    <figure className="activity-calendar">
      <ScrollArea
        type="auto"
        scrollbars="x"
        offsetScrollbars="x"
        scrollbarSize={5}
        viewportRef={viewport}
        classNames={{ scrollbar: 'activity-scrollbar', thumb: 'activity-scroll-thumb' }}
      >
        <div className="activity-board" style={{ '--week-count': columns } as CSSProperties}>
          <div className="activity-months" aria-hidden="true">
            {months.map(({ date, label, column }) => (
              <span key={date} style={{ gridColumn: `${column + 2} / span 2` }}>
                {label}
              </span>
            ))}
          </div>
          <div role="grid" aria-label={`${start} 至 ${end} 的每日提交`}>
            {weekdays.map((weekday, row) => (
              <div key={weekday} role="row" className="activity-row">
                <span role="rowheader" className="activity-weekday" aria-label={`星期${weekday}`}>
                  {row % 2 === 0 && row < 6 ? weekday : ''}
                </span>
                {Array.from({ length: columns }, (_, column) => {
                  const index = column * 7 + row - offset
                  const entry = days[index]
                  if (!entry) return <span key={column} role="presentation" />
                  return (
                    <div
                      key={entry.date}
                      role="gridcell"
                      tabIndex={index === selected ? 0 : -1}
                      aria-label={`${entry.date}，GitHub ${countLabel(entry.git)}，Codeforces ${countLabel(entry.cf)}`}
                      aria-selected={index === selected}
                      className="activity-cell"
                      data-level={entry.level}
                      data-day-index={index}
                      onFocus={() => setSelected(index)}
                      onClick={() => setSelected(index)}
                      onKeyDown={(event) => onKeyDown(event, index, row)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') setHovered(index)
                      }}
                      onPointerLeave={() => setHovered(undefined)}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
      <figcaption className="activity-caption">
        <Group gap={8} className="activity-counts">
          <time dateTime={day.date}>{day.date.replaceAll('-', '.')}</time>
          <span>
            <Anchor href={profiles.github} className="activity-source-link" underline="never">
              GitHub
            </Anchor>{' '}
            <strong>{countText(day.git)}</strong>
          </span>
          <span>
            <Anchor href={profiles.codeforces} className="activity-source-link" underline="never">
              Codeforces
            </Anchor>{' '}
            <strong>{countText(day.cf)}</strong>
          </span>
        </Group>
        <div className="activity-legend" aria-label="色阶从少到多">
          <span>少</span>
          {shades.map((level) => (
            <span key={level} className="activity-swatch" data-level={level} aria-hidden="true" />
          ))}
          <span>多</span>
        </div>
      </figcaption>
    </figure>
  )
}
