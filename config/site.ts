import { codingAccounts, projectEntries, repositories, timeZone } from '@/config/coding.mjs'

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const site = {
  name: 'NekoFanClub',
  author: 'MoeJiyun233',
  handle: `@${codingAccounts.github}`,
  intro: '想要成为人类',
  description: 'Neko Fans Club Site，just a blog keeper',
  motto: '你所热爱的，就是你的生活。',
  language: 'zh-CN',
  timeZone,
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || `https://jiyun233.github.io${basePath || '/NekoFanClub'}`
  ).replace(/\/+$/, ''),
  avatar: '/images/avatar.webp',
  repository: `https://github.com/${repositories.site}`,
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

export const siteFilings = [
  { label: '闽ICP备2026006101号-1', href: 'https://beian.miit.gov.cn/' },
  { label: '萌ICP备20269527号', href: 'https://icp.gov.moe/?keyword=20269527' },
] as const

const contacts = {
  github: { label: 'GitHub', href: `https://github.com/${codingAccounts.github}` },
  bilibili: { label: 'bilibili', href: 'https://space.bilibili.com/245830927' },
  telegram: { label: 'Telegram', href: 'https://t.me/jiyun233' },
  email: { label: 'Email', href: 'mailto:koishi@origin.pw' },
} as const

export const homeSocialLinks = [
  { ...contacts.github, icon: 'github-logo' },
  { ...contacts.bilibili, label: '哔哩哔哩', icon: 'television-simple' },
  { ...contacts.telegram, icon: 'telegram-logo' },
  { ...contacts.email, label: '邮件', icon: 'envelope-simple' },
] as const

export const aboutSocialLinks = [
  contacts.github,
  contacts.bilibili,
  { label: 'Discord', href: 'https://discord.com/users/ji_yun233' },
  contacts.telegram,
  { label: 'Steam', href: 'https://steamcommunity.com/profiles/76561199086420886/' },
  contacts.email,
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
