'use client'

import { useLang } from '@/context/LanguageContext'

export default function Highlights() {
  const { t } = useLang()
  return (
    <section id="highlights" className="pt-12 pb-14 sm:pt-16 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="sr-only">{t.highlights.title}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {t.highlights.items.map((h) => (
            <div key={h.metric} className="bg-card/50 border border-border rounded-lg p-5">
              <p className="text-xl font-bold text-accent mb-2">{h.metric}</p>
              <p className="text-sm leading-relaxed text-foreground-secondary">{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
