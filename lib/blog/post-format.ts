import { site } from '@/config/site'

const dateFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: site.timeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export const formatDate = (date: string) =>
  dateFormatter.format(new Date(date)).replaceAll('-', '.')
export const postHref = (slug: string) =>
  `/blog/${slug.split('/').map(encodeURIComponent).join('/')}/`
export const tagHref = (slug: string) => `/tags/${encodeURIComponent(slug)}/`

export type PostTag = { label: string; slug: string }

export type PostSummary = {
  slug: string
  title: string
  date: string
  summary: string
  tags: PostTag[]
  readingMinutes: number
  featured: boolean
}

export type SearchPost = Pick<PostSummary, 'slug' | 'title' | 'summary' | 'tags'>
