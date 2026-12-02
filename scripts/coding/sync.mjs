import { readFile, writeFile } from 'node:fs/promises'
import { codingAccounts, projectEntries, timeZone } from '../../config/coding.mjs'
import {
  activityWindow,
  codeforcesActivity,
  githubActivity,
  repositoryLanguages,
} from './sources.mjs'

const fallbackPath = new URL('../../data/coding.json', import.meta.url)
const localPath = new URL('../../data/coding.local.json', import.meta.url)

async function readSnapshot(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error
  }
}

async function recover(label, load, previous) {
  try {
    return await load()
  } catch (error) {
    console.warn(`[coding] ${label}: ${error.message}${previous ? '，保留快照' : ''}`)
    return previous
  }
}

async function main() {
  if (process.env.CODING_DATA_OFFLINE === '1') return
  const token = process.env.GITHUB_TOKEN
  const window = activityWindow(timeZone)
  const [local, fallback] = await Promise.all([readSnapshot(localPath), readSnapshot(fallbackPath)])
  const prior = [local, fallback].filter((data) => data?.timeZone === timeZone)
  const previousActivity = (source) =>
    prior.map((data) => data[source]).find((data) => data?.handle === codingAccounts[source])
  const previousLanguages = (repository) =>
    local?.languages?.[repository] ?? fallback?.languages?.[repository]
  const [github, codeforces, languages] = await Promise.all([
    recover(
      'GitHub commits',
      () => githubActivity(codingAccounts.github, window, token),
      previousActivity('github'),
    ),
    recover(
      'Codeforces',
      () => codeforcesActivity(codingAccounts.codeforces, window),
      previousActivity('codeforces'),
    ),
    Promise.all(
      projectEntries.map(async ({ repository }) => [
        repository,
        await recover(
          repository,
          () => repositoryLanguages(repository, token),
          previousLanguages(repository),
        ),
      ]),
    ),
  ])
  const snapshot = { timeZone, github, codeforces, languages: Object.fromEntries(languages) }
  const file = process.argv.includes('--snapshot') ? fallbackPath : localPath
  await writeFile(file, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(
    `[coding] GitHub ${github?.through ?? '—'} · Codeforces ${codeforces?.through ?? '—'}`,
  )
}

await main()
