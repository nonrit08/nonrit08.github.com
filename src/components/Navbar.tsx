'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/context/LanguageContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang, t } = useLang()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const items: [string, string][] = [
    ['experience', t.nav.experience],
    ['skills', t.nav.skills],
    ['education', t.nav.education],
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-background/95 backdrop-blur-sm shadow-lg shadow-card/20' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <a href="#hero" className="text-2xl font-bold text-accent">
            Portfolio
          </a>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex space-x-6">
              {items.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="text-foreground-secondary hover:text-accent transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
            <div className="flex rounded-full border border-border overflow-hidden text-sm" role="group" aria-label="Language">
              {(['th', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-3 py-1 transition-colors ${
                    lang === l ? 'bg-accent text-background font-semibold' : 'text-foreground-secondary hover:text-accent'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
