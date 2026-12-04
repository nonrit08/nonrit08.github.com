'use client'

import { useLang } from '@/context/LanguageContext'

export default function TechStack() {
  const { t } = useLang()
  return (
    <section id="skills" className="scroll-mt-16 py-14 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t.skills.title}</h2>
          <div className="flex gap-4 text-xs text-foreground-muted">
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-accent" />{t.skills.core}</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full border border-foreground-muted" />{t.skills.familiar}</span>
          </div>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          {t.skills.groups.map((g) => (
            <div key={g.category} className="grid sm:grid-cols-[11rem_1fr] gap-2 sm:gap-6 py-3">
              <dt className="font-semibold text-foreground">{g.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it.name}
                    className={`px-3 py-0.5 rounded-full text-sm ${
                      it.level === 'core'
                        ? 'bg-accent/20 text-accent border border-accent/40'
                        : 'text-foreground-muted border border-border'
                    }`}
                  >
                    {it.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
