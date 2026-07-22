"use client"

import { ArrowUpRight, Users } from "lucide-react"
import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

export function Community() {
  const { data } = useLang()

  return (
    <section id="comunidad" className="relative py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute top-1/4 -right-32 w-[560px] h-[380px] rounded-full bg-secondary/15 blur-3xl"
      />
      <div className="relative max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="secondary"
            eyebrow={data.ui.community.eyebrow}
            title={data.ui.community.title}
            description={data.ui.community.description}
          />
        </Animated>
        <ul className="mt-16 flex flex-col gap-6">
          {data.involvement.map((item, i) => (
            <Animated key={item.organization} delay={i * 0.08}>
              <li className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/50 transition-all duration-300">
                <div
                  aria-hidden
                  className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-secondary/0 group-hover:bg-secondary/20 blur-2xl transition-colors duration-500"
                />
                <div className="relative grid md:grid-cols-3 gap-6 md:gap-10">
                  <div className="md:col-span-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:rotate-6 transition-all duration-300">
                      <Users className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-xl font-serif tracking-tight text-brand">
                      {item.organization}
                    </h3>
                    <p className="text-sm text-foreground">{item.role}</p>
                    <p className="mt-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="inline-block h-1 w-1 rounded-full bg-secondary" />
                      {item.period}
                    </p>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-4 flex w-fit items-center gap-1.5 text-sm text-secondary underline-offset-4 hover:underline"
                      >
                        {data.ui.community.visit}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <ul className="flex flex-wrap gap-2 mt-4">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 space-y-2 list-disc list-outside ml-5 text-sm leading-relaxed text-muted-foreground marker:text-secondary/60">
                      {item.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            </Animated>
          ))}
        </ul>
      </div>
    </section>
  )
}
