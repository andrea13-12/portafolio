"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { useLang } from "@/lib/lang-context"
import { scrollToSection } from "@/lib/scroll-to-section"
import { LanguageToggle } from "@/components/shared/language-toggle"

export function Navbar() {
  const { data } = useLang()
  const [hovered, setHovered] = useState<string | null>(null)

  const navLinks = [
    { label: data.ui.nav.about, href: "#sobre-mi" },
    { label: data.ui.nav.experience, href: "#experiencia" },
    { label: data.ui.nav.projects, href: "#proyectos" },
    { label: data.ui.nav.community, href: "#comunidad" },
    { label: data.ui.nav.skills, href: "#skills" },
    { label: data.ui.nav.hobbies, href: "#hobbies" },
    { label: data.ui.nav.contact, href: "#contacto" },
  ]

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/70 border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="font-serif text-xl text-brand hover:scale-105 transition-transform inline-flex items-center gap-1.5"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            AT
          </a>
          <nav
            className="hidden md:flex items-center gap-6 text-sm"
            onMouseLeave={() => setHovered(null)}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                onMouseEnter={() => setHovered(link.href)}
                className="relative px-2 py-1 text-muted-foreground hover:text-brand transition-colors"
              >
                {link.label}
                {hovered === link.href ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  />
                ) : null}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <a
              href="#contacto"
              onClick={(e) => scrollToSection(e, "#contacto")}
              className="md:hidden inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-1.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {data.ui.nav.contact}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
