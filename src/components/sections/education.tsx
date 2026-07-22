"use client"

import { GraduationCap, Award } from "lucide-react"
import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

export function Education() {
  const { data } = useLang()

  return (
    <section id="formacion" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="secondary"
            eyebrow={data.ui.education.eyebrow}
            title={data.ui.education.title}
          />
        </Animated>
        <div className="flex flex-col gap-12 mt-16">
          <div className="flex flex-col gap-6">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-secondary">
              <GraduationCap className="h-4 w-4" />
              {data.ui.education.education}
            </h3>
            <ul className="grid md:grid-cols-2 gap-6">
              {data.education.map((entry, i) => (
                <Animated
                  key={entry.institution}
                  delay={i * 0.06}
                  className={i === 0 ? "md:col-span-2" : ""}
                >
                  <li className="group h-full rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/50 transition-all duration-300">
                    <h4 className="text-lg font-semibold text-brand">{entry.institution}</h4>
                    <p className="text-foreground">{entry.degree}</p>
                    <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="inline-block h-1 w-1 rounded-full bg-secondary" />
                      {entry.period}
                    </p>
                    <ul className="mt-4 space-y-1 text-sm text-muted-foreground list-disc list-outside ml-5 marker:text-secondary">
                      {entry.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </li>
                </Animated>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Award className="h-4 w-4" />
              {data.ui.education.certifications}
            </h3>
            <ul className="grid md:grid-cols-2 gap-6">
              {data.certifications.map((cert, i) => (
                <Animated key={cert.name} delay={i * 0.06}>
                  <li className="group h-full rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                    <h4 className="text-lg font-semibold text-brand">{cert.institution}</h4>
                    <p className="text-foreground">{cert.name}</p>
                    <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="inline-block h-1 w-1 rounded-full bg-primary" />
                      {cert.period}
                    </p>
                    {cert.description ? (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {cert.description}
                      </p>
                    ) : null}
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cert.topics.map((topic) => (
                        <li
                          key={topic}
                          className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </li>
                </Animated>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
