'use client'

import { MantineProvider, createTheme } from '@mantine/core'

const theme = createTheme({
  fontFamily: 'var(--font-site)',
  fontFamilyMonospace: 'var(--font-site)',
  headings: { fontFamily: 'var(--font-site)', fontWeight: 'var(--weight-heading)' },
  defaultRadius: 'md',
  primaryColor: 'blue',
  respectReducedMotion: true,
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider defaultColorScheme="auto" theme={theme}>
      {children}
    </MantineProvider>
  )
}
