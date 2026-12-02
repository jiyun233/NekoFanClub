import 'server-only'

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { codingAccounts, timeZone } from '@/config/coding.mjs'
import baseline from '@/data/coding.json'

type ActivitySource = keyof typeof codingAccounts

export type DailyActivity = {
  handle: string
  from: string
  through: string
  days: Record<string, number>
}

export type ActivityData = Partial<Record<ActivitySource, DailyActivity>>
export type LanguageBytes = Record<string, number>

type CodingData = ActivityData & {
  timeZone: string
  languages: Record<string, LanguageBytes>
}

function readLocal(): CodingData | undefined {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), 'data/coding.local.json'), 'utf8'))
  } catch (error) {
    if (!(error instanceof SyntaxError) && (error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error
    }
  }
}

export function getCodingData() {
  const local = readLocal()
  const candidates: CodingData[] = local ? [local, baseline] : [baseline]
  const latest = (source: ActivitySource) =>
    candidates
      .filter(
        (data) => data.timeZone === timeZone && data[source]?.handle === codingAccounts[source],
      )
      .map((data) => data[source]!)
      .sort((a, b) => b.through.localeCompare(a.through))[0]

  return {
    activity: { github: latest('github'), codeforces: latest('codeforces') } satisfies ActivityData,
    languages: { ...baseline.languages, ...local?.languages } as Record<string, LanguageBytes>,
  }
}
