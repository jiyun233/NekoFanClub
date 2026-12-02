import type { CSSProperties } from 'react'
import { ProgressRoot, ProgressSection } from '@mantine/core'
import type { LanguageBytes } from '@/lib/coding/coding-data'

const colors: Record<string, string> = {
  C: '#555555',
  'C#': '#178600',
  'C++': '#f34b7d',
  CSS: '#663399',
  Go: '#00add8',
  HTML: '#e34c26',
  Java: '#b07219',
  JavaScript: '#f1e05a',
  MDX: '#fcb32c',
  Python: '#3572a5',
  Rust: '#dea584',
  Shell: '#89e051',
  TeX: '#3d6117',
  TypeScript: '#3178c6',
  Vue: '#41b883',
}

export function ProjectLanguages({ bytes }: { bytes?: LanguageBytes }) {
  const entries = Object.entries(bytes ?? {}).sort((a, b) => b[1] - a[1])
  const total = entries.reduce((sum, [, size]) => sum + size, 0)
  if (total === 0) return null

  const segments = entries.map(([name, size]) => {
    const value = (size / total) * 100
    const label = value < 0.1 ? '<0.1%' : `${value.toFixed(1)}%`
    return { name, value, label, color: colors[name] ?? 'var(--progress-fill)' }
  })

  return (
    <div className="project-languages">
      <ProgressRoot className="language-bar" size={6} radius="xl" aria-hidden="true">
        {segments.map(({ name, value, color }) => (
          <ProgressSection key={name} value={value} color={color} withAria={false} />
        ))}
      </ProgressRoot>
      <ul className="language-labels" role="list" aria-label="仓库语言占比">
        {segments.map(({ name, label, color }) => (
          <li key={name}>
            <span
              className="language-dot"
              style={{ '--language-color': color } as CSSProperties}
              aria-hidden="true"
            />
            <span>{name}</span>
            <span className="language-value">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
