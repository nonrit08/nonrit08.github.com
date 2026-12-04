'use client'

import { useLang } from '@/context/LanguageContext'

export default function Education() {
  const { t } = useLang()
  const { education: e, languages: l } = t
  return (
    <section id="education" className="scroll-mt-16 py-14 bg-card/30">
      <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">{e.title}</h2>
          <p className="font-semibold text-accent">{e.degree}</p>
          <p className="text-foreground-secondary">{e.faculty}</p>
          <p className="text-foreground-secondary">{e.school}</p>
          <p className="text-sm text-foreground-muted mt-1">{e.period}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">{l.title}</h2>
          <ul className="space-y-1.5 text-foreground-secondary">
            {l.items.map((it) => (
              <li key={it.name}>
                <span className="font-semibold text-accent">{it.name}:</span> {it.level}
              </li>
            ))}
            <li>{l.client}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
