import { codingAccounts, projectEntries, repositories, timeZone } from '@/config/coding.mjs'

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const site = {
  name: 'NekoFanClub',
  author: 'MoeJiyun233',
  handle: `@${codingAccounts.github}`,
  intro: '写代码，也记录日常。',
  description: 'MoeJiyun233 的个人主页，看看上海时间、读一句话，或找到我的其他站点。',
  motto: '你所热爱的，就是你的生活。',
  language: 'zh-CN',
  timeZone,
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || `https://jiyun233.github.io${basePath || '/NekoFanClub'}`
  ).replace(/\/+$/, ''),
  avatar: '/images/avatar.webp',
  repository: `https://github.com/${repositories.site}`,
  profile: `https://github.com/${repositories.profile}`,
} as const

const navigation = [
  { href: '/', label: '首页', icon: 'house' },
  { href: '/blog/', label: '文章', icon: 'notebook', requires: 'posts' },
  { href: '/tags/', label: '标签', icon: 'tag', requires: 'tags' },
  { href: '/projects/', label: '项目', icon: 'code' },
  { href: '/about/', label: '关于', icon: 'user' },
] as const

export function getSiteNavigation(availability: { posts: boolean; tags: boolean }) {
  return navigation.filter((link) => !('requires' in link) || availability[link.requires])
}

export const socialLinks = [
  { label: 'GitHub', href: `https://github.com/${codingAccounts.github}`, icon: 'github-logo' },
  { label: '哔哩哔哩', href: 'https://space.bilibili.com/245830927', icon: 'television-simple' },
  { label: 'Telegram', href: 'https://t.me/jiyun233', icon: 'telegram-logo' },
  { label: '邮件', href: 'mailto:koishi@origin.pw', icon: 'envelope-simple' },
] as const

export type Project = {
  name: string
  repository: string
  description: string
  stack: readonly string[]
  icon?: string
}

export const projects: readonly Project[] = projectEntries

export function assetPath(path: string) {
  return `${basePath}${path}`
}

export function absoluteUrl(path: string) {
  return `${site.url}${path}`
}
