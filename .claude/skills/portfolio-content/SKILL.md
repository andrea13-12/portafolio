---
name: portfolio-content
description: Generate and maintain the typed content (`src/lib/data.ts`) for Andrea's portfolio from her CV. Use whenever the user wants to update copy, add a project, refine bios, or re-translate sections.
---

# portfolio-content

Single source of truth for portfolio copy lives in `src/lib/data.ts`. This skill rebuilds or edits that file from the CV (`CV-AndreaTorresCerdan_ATS_v3.docx.pdf`) and GitHub profile (`andrea13-12`).

## Shape

```ts
export type SiteData = {
  person: {
    name: string
    role: string         // "Transformación Digital y Producto"
    tagline: string      // 1 frase impactante
    location: string
    email: string
    phone: string
    links: { label: string; href: string }[]
  }
  about: string[]        // 2–3 párrafos
  experience: {
    company: string
    role: string
    start: string        // "Ene 2026"
    end: string | null   // null = actual
    location: string
    bullets: string[]    // logros, máx 6
  }[]
  projects: {
    name: string
    summary: string
    role: string
    stack: string[]
    repo?: string
    demo?: string
    highlights: string[] // máx 3
  }[]
  skills: {
    category: "Lenguajes" | "Frameworks" | "Bases de datos" | "Herramientas" | "Producto"
    items: string[]
  }[]
  education: {
    institution: string
    degree: string
    period: string
    highlights: string[]
  }[]
  languages: { name: string; level: string }[]
}
```

## Editorial rules
- **Idioma**: español (Andrea es nativa). Inglés sólo en términos técnicos.
- **Tono**: profesional, concreto, orientado a resultados. Nada de buzzwords vacíos.
- **Bullets**: empezar con verbo en pasado/presente, incluir métricas si existen ("+86 commits", "5 desarrolladores", "iOS 14.0+").
- **Tagline del hero**: máximo 12 palabras. Sugerencia base: *"Construyo productos digitales donde la ingeniería se encuentra con la estrategia."*

## Cuando se te invoque
1. Lee `CV-AndreaTorresCerdan_ATS_v3.docx.pdf` (ya extraído arriba en CLAUDE.md / memoria si está disponible).
2. Lee `src/lib/data.ts` actual.
3. Aplica el cambio mínimo solicitado o regenera el archivo completo si es la primera vez.
4. Mantén el orden: hero → about → experience → projects → skills → education → languages.
