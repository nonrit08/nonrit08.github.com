'use client'

import { useLang } from '@/context/LanguageContext'

export default function Experience() {
  const { t } = useLang()
  return (
    <section id="experience" className="scroll-mt-16 py-14 bg-card/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">{t.experience.title}</h2>
        <div className="space-y-6">
          {t.experience.jobs.map((job) => (
            <article key={job.company} className="border-l-2 border-accent/60 pl-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  {job.role} <span className="text-accent">· {job.company}</span>
                </h3>
                <span className="text-sm text-foreground-muted whitespace-nowrap">{job.period}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-foreground-secondary marker:text-accent leading-relaxed">
                {job.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
