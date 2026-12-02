import 'server-only'

import Link from 'next/link'
import { isValidElement, type ComponentProps, type ReactNode } from 'react'
import type { Root, RootContent } from 'hast'
import { Anchor, Image } from '@mantine/core'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { CopyCode } from '@/components/blog/copy-code'
import type { ArticleHeading } from '@/components/blog/article-nav'
import { assetPath } from '@/config/site'

const isLocal = (url?: string) => Boolean(url?.startsWith('/') && !url.startsWith('//'))

function ArticleLink({ href, children, ...props }: ComponentProps<'a'>) {
  if (href && isLocal(href) && !/\.[\da-z]+(?:[?#]|$)/i.test(href)) {
    return (
      <Anchor component={Link} href={href} {...props}>
        {children}
      </Anchor>
    )
  }
  return (
    <Anchor href={href && isLocal(href) ? assetPath(href) : href} {...props}>
      {children}
    </Anchor>
  )
}

function ArticleImage({ src, alt, title }: { src?: string; alt?: string; title?: string }) {
  return src ? (
    <Image src={isLocal(src) ? assetPath(src) : src} alt={alt ?? ''} title={title} loading="lazy" />
  ) : null
}

function ArticleCode({ children, ...props }: ComponentProps<'pre'>) {
  const code = isValidElement<{ children?: ReactNode }>(children)
    ? children.props.children
    : children
  return (
    <div className="code-shell">
      <pre tabIndex={0} {...props}>
        {children}
      </pre>
      {typeof code === 'string' && <CopyCode code={code.trimEnd()} />}
    </div>
  )
}

function ArticleTable(props: ComponentProps<'table'>) {
  return (
    <div className="article-table-wrap" tabIndex={0} role="region" aria-label="表格">
      <table {...props} />
    </div>
  )
}

function textOf(node: Root | RootContent): string {
  if (node.type === 'text') return node.value
  return 'children' in node ? node.children.map(textOf).join('') : ''
}

function captureHeadings(headings: ArticleHeading[]) {
  return () => (tree: Root) => {
    function scan(node: Root | RootContent) {
      if (
        node.type === 'element' &&
        (node.tagName === 'h2' || node.tagName === 'h3') &&
        typeof node.properties.id === 'string'
      ) {
        const text = textOf(node).trim()
        if (text)
          headings.push({ id: node.properties.id, level: node.tagName === 'h2' ? 2 : 3, text })
      }
      if ('children' in node) node.children.forEach(scan)
    }
    scan(tree)
  }
}

export async function renderPost(body: string) {
  const headings: ArticleHeading[] = []
  const { content } = await compileMDX({
    source: body,
    components: { a: ArticleLink, img: ArticleImage, pre: ArticleCode, table: ArticleTable },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          captureHeadings(headings),
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'append',
              properties: { className: ['heading-anchor'], ariaLabel: '此标题的永久链接' },
              content: {
                type: 'element',
                tagName: 'span',
                properties: { className: ['ph', 'ph-link-simple'], ariaHidden: 'true' },
                children: [],
              },
            },
          ],
        ],
      },
    },
  })
  return { content, headings }
}
