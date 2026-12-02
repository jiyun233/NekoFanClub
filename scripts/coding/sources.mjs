import { dayMs, midnight, shiftDay, wallDays } from '../../lib/time/civil-day.mjs'

const githubBase = 'https://api.github.com'
const codeforcesBase = 'https://codeforces.com/api'
const githubPageSize = 100
const cfPageSize = 1000

async function request(url, headers) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'NekoFanClub', Accept: 'application/json', ...headers },
    signal: AbortSignal.timeout(8_000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

const github = (path, token) =>
  request(`${githubBase}${path}`, {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token && { Authorization: `Bearer ${token}` }),
  })

export function activityWindow(timeZone, now = new Date()) {
  const date = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeZone })
  const through = date.format(now)
  return { from: shiftDay(through, 1 - wallDays), through, date }
}

function tally(handle, { from, through, date }, events) {
  const counts = new Map()
  for (const time of events.values()) {
    const day = date.format(time)
    if (day >= from && day <= through) counts.set(day, (counts.get(day) ?? 0) + 1)
  }
  return { handle, from, through, days: Object.fromEntries([...counts].sort()) }
}

export async function githubActivity(handle, window, token) {
  const search = async (from, through, page = 1) => {
    const query = new URLSearchParams({
      q: `author:${handle} is:public author-date:${from}..${through}`,
      sort: 'author-date',
      order: 'desc',
      per_page: String(githubPageSize),
      page: String(page),
    })
    const data = await github(`/search/commits?${query}`, token)
    if (
      data.incomplete_results ||
      !Number.isSafeInteger(data.total_count) ||
      !Array.isArray(data.items)
    ) {
      throw new Error('检索结果不完整')
    }
    return data
  }

  const events = new Map()
  const record = (items) => {
    for (const item of items) {
      if (
        item.repository?.private !== false ||
        item.author?.login?.toLowerCase() !== handle.toLowerCase()
      )
        continue
      const time = Date.parse(item.commit?.author?.date)
      if (typeof item.sha === 'string' && Number.isFinite(time)) events.set(item.sha, time)
    }
  }

  async function collect(from, through) {
    const first = await search(from, through)
    if (first.total_count > 1000) {
      const span = (midnight(through) - midnight(from)) / dayMs
      if (span < 1) throw new Error('单日结果超过 GitHub 搜索上限')
      const middle = shiftDay(from, Math.floor(span / 2))
      await collect(from, middle)
      await collect(shiftDay(middle, 1), through)
      return
    }
    record(first.items)
    for (let page = 2; page <= Math.ceil(first.total_count / githubPageSize); page++) {
      record((await search(from, through, page)).items)
    }
  }

  await collect(shiftDay(window.from, -1), shiftDay(window.through, 1))
  return tally(handle, window, events)
}

export async function codeforcesActivity(handle, window) {
  const events = new Map()
  for (let page = 0; page < 20; page++) {
    const query = new URLSearchParams({
      handle,
      from: String(1 + page * cfPageSize),
      count: String(cfPageSize),
    })
    const { status, result } = await request(`${codeforcesBase}/user.status?${query}`)
    if (status !== 'OK' || !Array.isArray(result)) throw new Error('未返回提交记录')
    let reachedStart = false
    for (const item of result) {
      const time = item.creationTimeSeconds * 1000
      if (!Number.isSafeInteger(item.id) || !Number.isSafeInteger(time) || time <= 0) continue
      if (window.date.format(time) < window.from) reachedStart = true
      else events.set(item.id, time)
    }
    if (reachedStart || result.length < cfPageSize) return tally(handle, window, events)
  }
  throw new Error('提交记录超过分页上限')
}

export async function repositoryLanguages(repository, token) {
  const [owner, repo] = repository.split('/')
  if (!owner || !repo) throw new Error('无效的仓库路径')
  const data = await github(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`,
    token,
  )
  if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('无效的语言数据')
  return Object.fromEntries(
    Object.entries(data).filter(([, bytes]) => Number.isSafeInteger(bytes) && bytes > 0),
  )
}
