'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faUser } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '@/context/LanguageContext'
import { contact, photo } from '@/data/profile'

const iconClass =
  'p-3 text-foreground-secondary hover:text-accent transition-colors'

export default function Hero() {
  const { t } = useLang()
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-36 sm:pb-20 bg-gradient-to-br from-gradient-from via-gradient-via to-gradient-to"
    >
      <div className="container mx-auto px-4 max-w-5xl flex flex-col items-center gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-12">
        {/* Profile photo: วางไฟล์ที่ public/images/profile.jpg */}
        <div className="shrink-0 w-40 h-40 sm:w-48 sm:h-48 md:w-60 md:h-60 rounded-full overflow-hidden border-2 border-border bg-card/50 flex items-center justify-center text-foreground-muted">
          {photoFailed ? (
            <FontAwesomeIcon icon={faUser} className="text-6xl" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt="Nonrit Srinawakul"
              width={240}
              height={240}
              className="w-full h-full object-cover"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>

        <div className="text-center md:text-left">
        <p className="text-accent font-medium mb-2">{t.hero.role}</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
          Nonrit Srinawakul
        </h1>
        <p className="text-lg sm:text-xl text-foreground-secondary max-w-2xl leading-relaxed mb-6 mx-auto md:mx-0">
          {t.hero.tagline}
        </p>

        <ul className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
          {t.hero.stats.map((s) => (
            <li key={s} className="px-3 py-1 rounded-full border border-border bg-card/50 text-sm text-foreground-secondary">
              {s}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a
            href="#experience"
            className="px-5 py-2.5 rounded-full bg-accent text-background font-semibold hover:bg-accent-light transition-colors"
          >
            {t.hero.ctaPrimary}
          </a>
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="px-5 py-2.5 rounded-full border border-accent text-accent hover:bg-card transition-colors"
            >
              {t.hero.ctaSecondary}
            </a>
          )}
          <div className="flex ml-1">
            {contact.github && (
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className={iconClass} aria-label="GitHub">
                <FontAwesomeIcon icon={faGithub} className="text-xl" />
              </a>
            )}
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={iconClass} aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
              </a>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className={iconClass} aria-label="Email">
                <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
              </a>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
