"use client"

import { motion } from "motion/react"
import { useLang } from "@/lib/lang-context"

export function LanguageToggle() {
  const { locale, toggle, data } = useLang()
  const isEn = locale === "en"

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={data.ui.toggle.switchTo}
      title={data.ui.toggle.switchTo}
      className="relative inline-flex items-center h-8 w-16 rounded-full border border-border bg-card overflow-hidden hover:border-primary/50 transition-colors"
    >
      <motion.span
        layout
        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        className={`absolute top-0.5 ${isEn ? "right-0.5" : "left-0.5"} h-7 w-7 rounded-full bg-primary shadow`}
      />
      <span
        className={`relative z-10 flex-1 text-center text-[10px] font-mono font-bold uppercase tracking-widest transition-colors ${
          !isEn ? "text-primary-foreground" : "text-muted-foreground"
        }`}
      >
        ES
      </span>
      <span
        className={`relative z-10 flex-1 text-center text-[10px] font-mono font-bold uppercase tracking-widest transition-colors ${
          isEn ? "text-primary-foreground" : "text-muted-foreground"
        }`}
      >
        EN
      </span>
    </button>
  )
}
