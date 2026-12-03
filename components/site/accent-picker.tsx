'use client'

import { useEffect, useId, useRef } from 'react'
import type { CSSProperties } from 'react'
import { Radio, UnstyledButton } from '@mantine/core'
import {
  useClickOutside,
  useDisclosure,
  useIsomorphicEffect,
  useLocalStorage,
  useMounted,
} from '@mantine/hooks'
import { accents, accentStorageKey, defaultAccent, normalizeAccent } from '@/config/appearance'

function fitOrbit(center: number, extent: number, limit: number) {
  const edge = Math.min(extent, limit / 2)
  return Math.min(Math.max(center, edge), limit - edge) - center
}

export function AccentPicker() {
  const [accent, setAccent] = useLocalStorage<ReturnType<typeof normalizeAccent>>({
    key: accentStorageKey,
    defaultValue: defaultAccent,
    serialize: (value) => value,
    deserialize: (value) => normalizeAccent(value),
  })
  const [opened, { close, toggle }] = useDisclosure(false)
  const mounted = useMounted()
  const orbitId = useId()
  const anchorRef = useClickOutside<HTMLDivElement>(close)
  const orbitRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const checkedRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (mounted) document.documentElement.dataset.accent = accent
  }, [accent, mounted])

  useIsomorphicEffect(() => {
    const anchor = anchorRef.current
    const orbit = orbitRef.current
    if (!opened || !anchor || !orbit) return

    const syncOrbit = () => {
      const { left, top, width, height, bottom } = anchor.getBoundingClientRect()
      const viewport = document.documentElement
      if (bottom <= 0 || top >= viewport.clientHeight) {
        close()
        return
      }
      const extent = orbit.offsetWidth / 2 + 2
      const x = fitOrbit(left + width / 2, extent, viewport.clientWidth)
      const y = fitOrbit(top + height / 2, extent, viewport.clientHeight)
      anchor.style.setProperty('--orbit-shift-x', `${x}px`)
      anchor.style.setProperty('--orbit-shift-y', `${y}px`)
    }

    syncOrbit()
    checkedRef.current?.focus({ preventScroll: true })
    const observer = new ResizeObserver(syncOrbit)
    observer.observe(anchor.closest('.header-inner') ?? anchor)
    window.addEventListener('resize', syncOrbit)
    window.addEventListener('scroll', syncOrbit, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncOrbit)
      window.removeEventListener('scroll', syncOrbit)
    }
  }, [anchorRef, close, opened])

  return (
    <div
      ref={anchorRef}
      className="accent-picker"
      data-open={opened ? '' : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={(event) => {
        if (opened && event.key === 'Escape') {
          event.stopPropagation()
          triggerRef.current?.focus({ preventScroll: true })
          close()
        }
      }}
    >
      <div className="accent-pivot">
        <UnstyledButton
          ref={triggerRef}
          className="control-button motion-tap accent-toggle"
          aria-label="主题色"
          aria-expanded={opened}
          aria-controls={orbitId}
          onClick={toggle}
        >
          <span className="accent-swatch" aria-hidden="true" />
        </UnstyledButton>
        <div ref={orbitRef} id={orbitId} className="accent-orbit" inert={!opened}>
          <Radio.Group
            value={accent}
            onChange={(value) => setAccent(normalizeAccent(value))}
            label="主题色"
            classNames={{ label: 'accent-label' }}
          >
            {accents.map(({ id, label }, index) => (
              <Radio.Card
                unstyled
                ref={accent === id ? checkedRef : undefined}
                className="accent-option"
                key={id}
                value={id}
                data-swatch={id}
                aria-label={label}
                tabIndex={accent === id ? 0 : -1}
                style={
                  {
                    '--orbit-angle': `${((index + 0.5) * 360) / accents.length - 90}deg`,
                  } as CSSProperties
                }
              >
                <span className="accent-swatch" aria-hidden="true" />
              </Radio.Card>
            ))}
          </Radio.Group>
        </div>
      </div>
    </div>
  )
}
