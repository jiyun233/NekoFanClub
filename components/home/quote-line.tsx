'use client'

import { useEffect, useState } from 'react'
import { Text, VisuallyHidden } from '@mantine/core'
import {
  useDocumentVisibility,
  useFocusWithin,
  useHover,
  useMergedRef,
  useReducedMotion,
} from '@mantine/hooks'
import { site } from '@/config/site'

const lines = [
  { text: '声に出すのは簡単で でも伝えるのは難しくて。', lang: 'ja' },
  { text: site.motto },
]
const quoteInterval = 12_000

export function QuoteLine() {
  const [selected, setSelected] = useState(0)
  const { hovered, ref: hoverRef } = useHover<HTMLElement>()
  const { focused, ref: focusRef } = useFocusWithin<HTMLElement>()
  const ref = useMergedRef(hoverRef, focusRef)
  const reducedMotion = useReducedMotion()
  const documentVisibility = useDocumentVisibility()

  useEffect(() => {
    if (hovered || focused || reducedMotion || documentVisibility !== 'visible') return
    const timer = window.setInterval(() => {
      setSelected((current) => (current + 1) % lines.length)
    }, quoteInterval)
    return () => window.clearInterval(timer)
  }, [hovered, focused, reducedMotion, documentVisibility])

  return (
    <section
      ref={ref}
      id="one-line"
      aria-label="一言"
      aria-describedby="quote-instructions"
      className="home-quote"
      tabIndex={0}
    >
      <VisuallyHidden id="quote-instructions">聚焦时暂停轮播</VisuallyHidden>
      {lines.map(({ text, lang }, index) => (
        <Text
          key={text}
          component="blockquote"
          lang={lang}
          className="quote-line"
          data-current={index === selected ? '' : undefined}
          aria-hidden={index !== selected || undefined}
        >
          {text}
        </Text>
      ))}
    </section>
  )
}
