"use client"

import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

const tones = [
  { border: "hover:border-primary/50", chip: "hover:border-primary/40 hover:text-primary" },
  { border: "hover:border-secondary/50", chip: "hover:border-secondary/40 hover:text-secondary" },
  { border: "hover:border-accent/70", chip: "hover:border-accent/60 hover:text-amber-700" },
  { border: "hover:border-brand/40", chip: "hover:border-brand/40 hover:text-brand" },
] as const

const trailingStartCol: Record<number, string> = {
  0: "",
  1: "lg:col-start-3",
  2: "lg:col-start-2",
}

export function Skills() {
  const { data } = useLang()
  const total = data.skills.length
  const remainder = total % 3
  const trailingStartIndex = remainder === 0 ? -1 : total - remainder
  const startClass = trailingStartCol[remainder] ?? ""

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-muted/40">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="primary"
            eyebrow={data.ui.skills.eyebrow}
            title={data.ui.skills.title}
          />
        </Animated>
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6 mt-16">
          {data.skills.map((group, i) => {
            const tone = tones[i % tones.length]
            const isTrailingStart = i === trailingStartIndex
            return (
              <Animated
                key={group.category}
                delay={i * 0.06}
                className={`lg:col-span-2 ${isTrailingStart ? startClass : ""}`}
              >
                <div
                  className={`group h-full rounded-2xl border border-border bg-card p-6 md:p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${tone.border}`}
                >
                  <h3 className="font-mono text-xs uppercase tracking-widest text-brand">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2 mt-4">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground transition-colors ${tone.chip}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Animated>
            )
          })}
        </div>
        <Animated delay={0.12}>
          <div className="mt-6 rounded-2xl border border-brand/15 bg-brand/[0.04] p-6 md:p-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brand">
              {data.ui.skills.competencies}
            </h3>
            <ul className="flex flex-wrap gap-2 mt-4">
              {data.competencies.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center rounded-full border border-brand/20 bg-background px-3 py-1.5 text-xs md:text-sm text-brand transition-colors hover:border-brand/50 hover:bg-brand hover:text-brand-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Animated>
      </div>
    </section>
  )
}
