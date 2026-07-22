"use client"

import Image from "next/image"
import { ArrowRight, MapPin, Sparkles } from "lucide-react"
import { motion, useReducedMotion, type Variants } from "motion/react"
import { useLang } from "@/lib/lang-context"
import { scrollToSection } from "@/lib/scroll-to-section"

export function Hero() {
  const { data } = useLang()
  const { person, ui } = data
  const reduce = useReducedMotion()
  const githubHref = person.links.find((l) => l.icon === "github")?.href

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  }
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
        },
      }

  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden className="noise absolute inset-0" />
      <div
        aria-hidden
        className="blob-a absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-secondary/40 blur-3xl"
      />
      <div
        aria-hidden
        className="blob-b absolute -top-20 right-0 w-[480px] h-[480px] rounded-full bg-primary/35 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full bg-accent/30 blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 pt-24 md:pt-32 pb-24 md:pb-32">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="flex flex-col gap-8"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card/70 backdrop-blur px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-brand"
          >
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            <MapPin className="h-3.5 w-3.5" />
            {person.location}
          </motion.span>

          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-serif tracking-tight text-brand leading-[1.05]"
          >
            {person.name.split(" ").map((word, i) => (
              <span key={i} className="inline-block mr-3">
                {i === 0 ? <span className="text-gradient-brand">{word}</span> : word}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={item}
            className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl"
          >
            {person.role}.{" "}
            <span className="font-serif italic text-foreground">
              <span className="highlight-marker">{person.tagline}</span>
            </span>
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              onClick={(e) => scrollToSection(e, "#proyectos")}
              className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-sm font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              {ui.hero.viewProjects}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#contacto"
              onClick={(e) => scrollToSection(e, "#contacto")}
              className="inline-flex items-center justify-center border border-brand/20 text-brand rounded-full px-6 h-12 text-sm font-medium hover:bg-brand hover:text-brand-foreground hover:-translate-y-0.5 transition-all duration-300"
            >
              {ui.hero.letsTalk}
            </a>
            {githubHref ? (
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-4 h-12 text-sm font-medium hover:rotate-1 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Sparkles className="h-4 w-4" />
                {ui.hero.github}
              </a>
            ) : null}
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-4 pt-4">
            <div className="float-slow relative">
              <div aria-hidden className="absolute inset-0 rounded-full bg-primary/30 blur-xl" />
              <Image
                src={person.avatar}
                width={72}
                height={72}
                alt={`Foto de ${person.name}`}
                className="relative rounded-full ring-2 ring-card shadow-lg"
                unoptimized
              />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {ui.hero.githubLabel}
              </span>
              <span className="text-sm text-foreground font-medium">@andrea13-12</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
