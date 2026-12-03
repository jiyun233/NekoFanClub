import '@mantine/core/styles.layer.css'
import '@/styles/icons.css'
import '@/styles/fonts.css'
import '@/styles/theme.css'
import '@/styles/palette.css'
import '@/styles/motion.css'
import '@/styles/site.css'
import '@/styles/profile.css'
import '@/styles/home.css'
import '@/styles/activity.css'
import '@/styles/journal.css'

import type { Metadata, Viewport } from 'next'
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core'
import { accentInitScript } from '@/config/appearance'
import { absoluteUrl, site } from '@/config/site'
import { getSearchPosts } from '@/lib/blog/posts'
import { canonicalAlternates } from '@/lib/site/metadata'
import { Providers } from '@/components/site/providers'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.author} 的个人主页`, template: `%s · ${site.name}` },
  description: site.description,
  alternates: canonicalAlternates('/'),
  openGraph: {
    title: site.name,
    description: site.description,
    url: absoluteUrl('/'),
    type: 'website',
    siteName: site.name,
    locale: 'zh_CN',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9fb' },
    { media: '(prefers-color-scheme: dark)', color: '#111217' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const searchPosts = getSearchPosts()

  return (
    <html lang={site.language} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
        <script dangerouslySetInnerHTML={{ __html: accentInitScript }} />
      </head>
      <body>
        <Providers>
          <a className="skip-link" href="#main-content">
            跳转到正文
          </a>
          <SiteHeader searchPosts={searchPosts} />
          <main className="site-frame site-main" id="main-content" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter showFeed={searchPosts.length > 0} />
        </Providers>
      </body>
    </html>
  )
}
