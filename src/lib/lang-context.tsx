"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { localizedData, type Locale, type LocalizedData } from "@/lib/data"

interface LangContextValue {
  locale: Locale
  data: LocalizedData
  toggle: () => void
}

const LangContext = createContext<LangContextValue | null>(null)

const STORAGE_KEY = "portafolio.locale"

function readInitialLocale(): Locale {
  if (typeof window === "undefined") return "es"
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === "es" || stored === "en") return stored
  return "es"
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es")

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- post-hydration sync from localStorage
    setLocale(readInitialLocale())
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const toggle = useCallback(() => {
    setLocale((prev) => {
      const next = prev === "es" ? "en" : "es"
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {}
      return next
    })
  }, [])

  return (
    <LangContext.Provider value={{ locale, data: localizedData[locale], toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used within LangProvider")
  return ctx
}
