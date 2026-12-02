import 'server-only'

import { Buffer } from 'node:buffer'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative, sep } from 'node:path'
import { cache } from 'react'
import matter from 'gray-matter'
import { slug as slugify } from 'github-slugger'
import type { PostSummary, PostTag, SearchPost } from './post-format'

const directory = join(process.cwd(), 'content', 'posts')
const titleCollator = new Intl.Collator('zh-CN')

type Post = PostSummary & { body: string }

function pathSegment(value: string) {
  return /^(?!u-)[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(value)
    ? value
    : `u-${Buffer.from(value, 'utf8').toString('hex')}`
}

function listPostFiles(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name)
    if (entry.isDirectory()) return listPostFiles(path)
    return entry.isFile() && /\.mdx?$/.test(entry.name) ? [path] : []
  })
}

function countReadingMinutes(body: string) {
  const text = body.replace(/^[ \t]*(`{3,}|~{3,}).*?^\s*\1[ \t]*$/gms, '')
  const han = text.match(/\p{Script=Han}/gu)?.length ?? 0
  const words = text.match(/[\p{Script=Latin}\d]+(?:['’][\p{Script=Latin}]+)*/gu)?.length ?? 0
  return Math.max(1, Math.ceil(han / 350 + words / 220))
}

function readPost(file: string): Post | null {
  const { data, content: body } = matter(readFileSync(file, 'utf8'))
  if (data.draft === true) return null

  const slug = relative(directory, file)
    .slice(0, -extname(file).length)
    .split(sep)
    .map(pathSegment)
    .join('/')
  const error = (message: string) => new Error(`文章 ${slug}: ${message}`)
  const { title, summary } = data
  const date = data.date instanceof Date ? data.date.toISOString() : data.date

  if (typeof title !== 'string' || !title.trim()) throw error('缺少 title')
  if (typeof summary !== 'string' || !summary.trim()) throw error('缺少 summary')
  if (typeof date !== 'string' || !Number.isFinite(Date.parse(date))) throw error('date 格式无效')

  if (data.tags !== undefined && !Array.isArray(data.tags)) throw error('tags 应为字符串列表')
  const tags = new Map<string, PostTag>()
  for (const label of data.tags ?? []) {
    if (typeof label !== 'string' || !label.trim()) throw error('tags 包含无效值')
    const normalized = label.trim().normalize('NFKC')
    const tagSlug = pathSegment(slugify(normalized) || normalized)
    tags.set(tagSlug, { label: label.trim(), slug: tagSlug })
  }

  return {
    slug,
    title: title.trim(),
    summary: summary.trim(),
    date: new Date(date).toISOString(),
    tags: [...tags.values()],
    featured: data.featured === true,
    readingMinutes: countReadingMinutes(body),
    body,
  }
}

export const getPosts = cache(() => {
  const slugs = new Set<string>()
  if (!existsSync(directory)) return []

  return listPostFiles(directory)
    .map(readPost)
    .filter((post): post is Post => post !== null)
    .map((post) => {
      if (slugs.has(post.slug)) throw new Error(`重复的文章路径: ${post.slug}`)
      slugs.add(post.slug)
      return post
    })
    .sort((a, b) => b.date.localeCompare(a.date) || titleCollator.compare(a.title, b.title))
})

export function getSearchPosts(): SearchPost[] {
  return getPosts().map(({ slug, title, summary, tags }) => ({ slug, title, summary, tags }))
}

export function getTagGroups() {
  const groups = new Map<string, PostTag & { posts: Post[] }>()
  for (const post of getPosts()) {
    for (const tag of post.tags) {
      const group = groups.get(tag.slug)
      if (group) group.posts.push(post)
      else groups.set(tag.slug, { ...tag, posts: [post] })
    }
  }
  return [...groups.values()].sort(
    (a, b) => b.posts.length - a.posts.length || titleCollator.compare(a.label, b.label),
  )
}

export function getPostContext(slug: string) {
  const posts = getPosts()
  const index = posts.findIndex((post) => post.slug === slug)
  if (index < 0) return null
  return { post: posts[index], newer: posts[index - 1], older: posts[index + 1] }
}
