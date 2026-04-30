"use client"

import Image from "next/image"
import { useReducedMotion } from "motion/react"
import { useLang } from "@/lib/lang-context"
import { SectionHeading } from "@/components/shared/section-heading"
import { Animated } from "@/components/shared/animated"

export function Hobbies() {
  const { data } = useLang()
  const reduce = useReducedMotion()
  const slides = data.hobbies
  const reel = [...slides, ...slides]

  return (
    <section id="hobbies" className="relative py-24 md:py-32 bg-muted/30 overflow-hidden">
      <Wave position="top" />
      <Wave position="bottom" />

      <div className="relative">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <Animated>
            <SectionHeading
              accent="secondary"
              eyebrow={data.ui.hobbies.eyebrow}
              title={data.ui.hobbies.title}
              description={data.ui.hobbies.description}
            />
          </Animated>
        </div>

        <Animated delay={0.1}>
          <div className="mt-16 group relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 z-10 w-16 md:w-32 bg-gradient-to-r from-muted/60 to-transparent pointer-events-none"
            />
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 z-10 w-16 md:w-32 bg-gradient-to-l from-muted/60 to-transparent pointer-events-none"
            />

            <div
              className={`flex gap-6 py-12 w-max ${
                reduce ? "" : "marquee-track group-hover:[animation-play-state:paused]"
              }`}
            >
              {reel.map((slide, i) => {
                const delay = (i % slides.length) * 0.5
                return (
                  <div key={i} className="shrink-0">
                    <div
                      className={`relative w-64 md:w-72 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-primary/10 transition-transform duration-500 hover:scale-105 hover:shadow-primary/30 ${
                        reduce ? "" : "hobby-bob"
                      }`}
                      style={{ animationDelay: `${delay}s` }}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt || `Hobby ${(i % slides.length) + 1}`}
                        fill
                        sizes="(max-width: 768px) 256px, 288px"
                        className="object-cover"
                        priority={i === 0}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Animated>
      </div>
    </section>
  )
}

interface WaveProps {
  position: "top" | "bottom"
}

function Wave({ position }: WaveProps) {
  const isTop = position === "top"
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 ${
        isTop ? "top-0" : "bottom-0 rotate-180"
      } h-24 md:h-32 overflow-hidden`}
    >
      <svg
        className="absolute inset-x-0 top-0 h-full w-[200%] wave-drift-slow"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,80 C240,120 480,40 720,72 C960,104 1200,32 1440,72 L1440,120 L0,120 Z"
          fill="rgba(139, 92, 246, 0.18)"
        />
      </svg>
      <svg
        className="absolute inset-x-0 top-0 h-full w-[200%] wave-drift-fast"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,90 C240,50 480,110 720,80 C960,50 1200,108 1440,76 L1440,120 L0,120 Z"
          fill="rgba(56, 189, 248, 0.22)"
        />
      </svg>
      <svg
        className="absolute inset-x-0 top-0 h-full w-[200%] wave-drift-medium"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,100 C320,70 640,118 960,92 C1200,72 1320,108 1440,90 L1440,120 L0,120 Z"
          fill="rgba(253, 224, 71, 0.22)"
        />
      </svg>
    </div>
  )
}
