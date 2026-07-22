"use client"

import { Briefcase } from "lucide-react"
import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

export function Experience() {
  const { data } = useLang()

  return (
    <section id="experiencia" className="relative py-24 md:py-32 bg-muted/40">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="primary"
            eyebrow={data.ui.experience.eyebrow}
            title={data.ui.experience.title}
          />
        </Animated>
        <ol className="mt-16 flex flex-col gap-6">
          {data.experience.map((item, i) => {
            const end = item.end ?? data.ui.experience.present
            const period = item.start === end ? item.start : `${item.start} — ${end}`
            return (
              <Animated key={`${item.company}-${item.start}`} delay={i * 0.08}>
                <li className="group relative rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:border-primary/40 transition-all duration-300">
                  <div
                    aria-hidden
                    className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-primary/0 group-hover:bg-primary transition-colors"
                  />
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-6 transition-all duration-300">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-brand">{item.company}</h3>
                      <p className="text-foreground">{item.role}</p>
                      <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        <span className="inline-block h-1 w-1 rounded-full bg-primary" />
                        {period} · {item.location}
                      </p>
                      <ul className="mt-4 space-y-2 list-disc list-outside ml-5 text-base leading-relaxed text-muted-foreground marker:text-primary/60">
                        {item.bullets.map((bullet, index) => (
                          <li key={index}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </Animated>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
