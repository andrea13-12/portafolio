"use client"

import { ArrowUpRight, Mail } from "lucide-react"
import type { ComponentType, SVGProps } from "react"
import { useLang } from "@/lib/lang-context"
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

interface ContactCard {
  label: string
  value: string
  href: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  tone: "primary" | "secondary" | "accent"
}

const toneStyles: Record<ContactCard["tone"], { border: string; text: string; bg: string }> = {
  primary: {
    border: "hover:border-primary/60",
    text: "group-hover:text-primary",
    bg: "group-hover:bg-primary/10",
  },
  secondary: {
    border: "hover:border-secondary/60",
    text: "group-hover:text-secondary",
    bg: "group-hover:bg-secondary/10",
  },
  accent: {
    border: "hover:border-accent",
    text: "group-hover:text-amber-700",
    bg: "group-hover:bg-accent/30",
  },
}

export function Contact() {
  const { data } = useLang()
  const { person } = data
  const linkedinHref = person.links.find((l) => l.icon === "linkedin")?.href
  const githubHref = person.links.find((l) => l.icon === "github")?.href

  const cards: ContactCard[] = [
    {
      label: "Email",
      value: person.email,
      href: `mailto:${person.email}`,
      Icon: Mail,
      tone: "primary",
    },
    {
      label: "LinkedIn",
      value: "andrea-torres-cerdan",
      href: linkedinHref ?? "#",
      Icon: LinkedinIcon,
      tone: "secondary",
    },
    {
      label: "GitHub",
      value: "andrea13-12",
      href: githubHref ?? "#",
      Icon: GithubIcon,
      tone: "accent",
    },
  ]

  return (
    <section id="contacto" className="relative py-24 md:py-32 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/15 blur-3xl"
      />
      <div className="relative max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="primary"
            eyebrow={data.ui.contact.eyebrow}
            title={data.ui.contact.title}
            description={data.ui.contact.description}
          />
        </Animated>
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          {cards.map(({ label, value, href, Icon, tone }, i) => {
            const isExternal = href.startsWith("http")
            const styles = toneStyles[tone]
            return (
              <Animated key={label} delay={i * 0.08}>
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer noopener" : undefined}
                  className={`group relative block h-full rounded-2xl border border-border bg-card p-6 md:p-7 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ${styles.border}`}
                >
                  <ArrowUpRight
                    className={`absolute top-6 right-6 h-5 w-5 text-muted-foreground transition-all group-hover:rotate-12 ${styles.text}`}
                  />
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-muted transition-colors ${styles.bg}`}
                  >
                    <Icon className={`h-5 w-5 text-muted-foreground transition-colors ${styles.text}`} />
                  </div>
                  <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {label}
                  </p>
                  <p
                    className={`mt-2 text-sm md:text-base text-brand font-medium whitespace-nowrap overflow-hidden text-ellipsis transition-colors ${styles.text}`}
                    title={value}
                  >
                    {value}
                  </p>
                </a>
              </Animated>
            )
          })}
        </div>
      </div>
    </section>
  )
}
