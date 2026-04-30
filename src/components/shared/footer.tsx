"use client"

import { Mail } from "lucide-react"
import type { ComponentType, SVGProps } from "react"
import { useLang } from "@/lib/lang-context"
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons"

type IconKey = "github" | "linkedin" | "mail"

const iconMap: Record<IconKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
}

export function Footer() {
  const { data } = useLang()
  const year = new Date().getFullYear()
  const { person } = data

  return (
    <footer className="relative border-t border-border mt-24 bg-muted/40">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-serif text-lg text-brand">{person.name}</span>
            <span className="text-sm text-muted-foreground">
              {person.location} · &copy; {year}
            </span>
          </div>
          <ul className="flex items-center gap-3">
            {person.links.map((link) => {
              const Icon = link.icon ? iconMap[link.icon] : undefined
              if (!Icon) return null
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </footer>
  )
}
