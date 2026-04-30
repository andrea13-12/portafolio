"use client"

import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

export function About() {
  const { data } = useLang()

  return (
    <section id="sobre-mi" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="secondary"
            eyebrow={data.ui.about.eyebrow}
            title={data.ui.about.title}
          />
        </Animated>
        <div className="grid md:grid-cols-3 gap-12 mt-16">
          <Animated className="md:col-span-1" delay={0.1}>
            <div className="group relative rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/40 transition-all duration-300">
              <div
                aria-hidden
                className="absolute -inset-px rounded-2xl bg-gradient-to-br from-secondary/0 via-secondary/0 to-secondary/15 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <p className="relative font-serif italic text-2xl text-brand leading-snug">
                {data.ui.about.pillTitle}
              </p>
              <p className="relative mt-4 font-mono text-xs uppercase tracking-widest text-secondary">
                {data.ui.about.pillSub}
              </p>
            </div>
          </Animated>
          <div className="md:col-span-2 flex flex-col gap-6">
            {data.about.map((paragraph, index) => (
              <Animated key={index} delay={0.15 + index * 0.05}>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              </Animated>
            ))}
          </div>
        </div>
        <Animated delay={0.2}>
          <ul className="flex flex-wrap gap-2 mt-12">
            {data.languages.map((lang) => (
              <li
                key={lang.name}
                className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground hover:border-secondary/50 hover:text-secondary transition-colors"
              >
                {lang.name} · {lang.level}
              </li>
            ))}
          </ul>
        </Animated>
      </div>
    </section>
  )
}
