import type { CSSProperties } from 'react'
import { ProfileAvatar } from '@/components/site/profile-avatar'
import { Icon } from '@/components/ui/icon'
import { aboutSocialLinks, site } from '@/config/site'
import { pageMetadata } from '@/lib/site/metadata'
import styles from './about.module.css'
import { techGroups } from './tech-stack'

const title = 'About Me'
const description = '你所热爱的，就是你的生活'

export const metadata = pageMetadata(title, description, '/about/')

const profileDetails = [
  ['BASE', 'Fujian / Asia'],
  ['TAGS', '音ゲー·Coding'],
  ['BUILD', '想要成为人类'],
] as const

export default function AboutPage() {
  return (
    <div className="index-page enter">
      <header className={styles.hero}>
        <div>
          <p className="eyebrow">
            <Icon name="user" /> ABOUT
          </p>
          <h1 lang="en">{title}</h1>
          <p className={styles.quote}>{description}</p>
        </div>
        <div className={styles.identity}>
          <ProfileAvatar size={72} />
          <div>
            <p className={styles.name}>{site.author}</p>
            <p className={`eyebrow ${styles.status}`} lang="en">
              OPEN TO HELLO
            </p>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="about-start">
        <p className={`eyebrow ${styles.sectionLabel}`} aria-hidden="true">
          01 / START
        </p>
        <div className={styles.sectionContent}>
          <h2 id="about-start" lang="en">
            Here is jiyun233.
          </h2>
          <p className={styles.intro}>是音游痴、是技术宅、是卑微互联网驻民</p>
          <dl className={styles.facts}>
            {profileDetails.map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow" lang="en">
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about-stack">
        <p className={`eyebrow ${styles.sectionLabel}`} aria-hidden="true">
          02 / TECH
        </p>
        <div className={styles.sectionContent} lang="en">
          <h2 id="about-stack">STACK</h2>
          <dl className={styles.stack}>
            {techGroups.map(({ label, items }) => (
              <div key={label} className={styles.stackGroup}>
                <dt className="eyebrow">{label}</dt>
                <dd>
                  <ul className={styles.stackList} role="list">
                    {items.map(({ name, color, viewBox, path }) => (
                      <li className={styles.tech} key={name}>
                        <svg
                          viewBox={viewBox}
                          fill="currentColor"
                          style={{ '--tech-brand': color } as CSSProperties}
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d={path} />
                        </svg>
                        {name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about-links">
        <p className={`eyebrow ${styles.sectionLabel}`} aria-hidden="true">
          03 / LINKS
        </p>
        <div className={styles.sectionContent} lang="en">
          <h2 id="about-links">To find me</h2>
          <ul className={styles.links} role="list">
            {aboutSocialLinks.map(({ label, href }) => {
              const email = href.startsWith('mailto:')
              return (
                <li key={href}>
                  <a
                    href={href}
                    target={email ? undefined : '_blank'}
                    rel={email ? undefined : 'noopener noreferrer'}
                  >
                    {label} <Icon name={email ? 'envelope-simple' : 'arrow-up-right'} size={16} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}
