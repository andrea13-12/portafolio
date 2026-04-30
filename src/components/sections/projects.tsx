"use client"

import { ExternalLink } from "lucide-react"
import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"
import { GithubIcon } from "@/components/shared/brand-icons"

export function Projects() {
  const { data } = useLang()

  return (
    <section id="proyectos" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <Animated>
          <SectionHeading
            accent="accent"
            eyebrow={data.ui.projects.eyebrow}
            title={data.ui.projects.title}
            description={data.ui.projects.description}
          />
        </Animated>
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {data.projects.map((project, i) => {
            const isOddTrailing =
              data.projects.length % 2 === 1 && i === data.projects.length - 1
            return (
            <Animated
              key={project.name}
              delay={i * 0.08}
              className={`md:col-span-2 ${isOddTrailing ? "md:col-start-2" : ""}`}
            >
              <article className="group h-full relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col hover:-translate-y-1 hover:shadow-xl hover:border-accent/60 transition-all duration-300">
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-accent/0 group-hover:bg-accent/30 blur-2xl transition-colors duration-500"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {project.year}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-accent/30 text-brand px-3 py-1 text-xs font-medium">
                    {project.role}
                  </span>
                </div>
                <h3 className="relative text-2xl font-serif mt-4 text-brand tracking-tight group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="relative mt-2 text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>
                <ul className="relative flex flex-wrap gap-2 mt-4">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <ul className="relative mt-4 space-y-1 text-sm text-muted-foreground list-disc list-outside ml-5 marker:text-accent">
                  {project.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-6 flex items-center gap-5 border-t border-border">
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <GithubIcon className="h-4 w-4" />
                      {data.ui.projects.repo}
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {data.ui.projects.demo}
                    </a>
                  ) : null}
                </div>
              </article>
            </Animated>
            )
          })}
        </div>
      </div>
    </section>
  )
}
