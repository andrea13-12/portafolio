# CLAUDE.md — Portafolio Andrea Torres

Sitio web personal de **Andrea Melissa Torres Cerdan** (Lima, Perú). Ingeniera Empresarial y de Sistemas + desarrolladora full-stack con foco en transformación digital y producto.

## Misión del proyecto
Mostrar de forma elegante el perfil técnico-estratégico de Andrea: experiencia en Spring Boot / React / Swift, liderazgo de proyectos clínicos y formación en Product Management. La página tiene que verse profesional ante reclutadores tech y stakeholders de producto.

## Stack
- **Framework**: Next.js 15 (App Router) + React 19
- **Lenguaje**: TypeScript (strict)
- **Estilos**: Tailwind CSS v4 + tokens en CSS variables
- **UI**: shadcn/ui (Radix primitives) + lucide-react para iconos
- **Animaciones**: motion (antes framer-motion)
- **Fuentes**: next/font (Geist o Inter)
- **Linter/format**: Biome o ESLint + Prettier
- **Deploy**: Vercel
- **Package manager**: npm

## Arquitectura
```
src/
├── app/                 # App Router pages, layouts
│   ├── layout.tsx       # root layout, fonts, metadata
│   ├── page.tsx         # home (hero + secciones)
│   └── globals.css      # tailwind + tokens
├── components/
│   ├── ui/              # shadcn primitives
│   ├── sections/        # Hero, About, Experience, Projects, Skills, Contact
│   └── shared/          # Navbar, Footer, ThemeToggle
├── lib/
│   ├── data.ts          # contenido del CV en TypeScript tipado
│   └── utils.ts         # cn() y helpers
└── types/
```

## Reglas de código
- TypeScript estricto, sin `any`. Tipos exportados desde `src/types/`.
- Server Components por defecto. `"use client"` sólo donde haga falta interactividad.
- Componentes pequeños y enfocados (un componente por archivo, ≤150 líneas).
- Datos del CV en `src/lib/data.ts` como única fuente de verdad — nunca hardcodear texto en JSX.
- Accesibilidad: roles ARIA correctos, contraste AA, navegación por teclado, `prefers-reduced-motion`.
- Responsive mobile-first: 320 / 768 / 1024 / 1280 breakpoints.
- Imágenes con `next/image` + lazy loading. SVGs como componentes.
- Sin librerías innecesarias — preferir CSS y componentes propios cuando sea simple.

## Subagentes (`.claude/agents/`)
- `ux-ui-designer` — sistema de diseño, paleta, tipografía, layout, motion specs.
- `frontend-engineer` — implementa secciones React/Next, integra shadcn, motion.
- `coding-architect` — decisiones arquitectónicas, calidad de código, reviews.

## Skills (`.claude/skills/`)
- `portfolio-content` — convierte experiencias del CV a copy del sitio.
- `validate-build` — corre lint, typecheck, build y smoke-test en Chrome.

## Comandos clave
```bash
npm run dev       # dev server en :3000
npm run build     # build de producción
npm run lint      # lint
npm run typecheck # tsc --noEmit
```

## Contenido fuente
- CV: `CV-AndreaTorresCerdan_ATS_v3.docx.pdf`
- GitHub: https://github.com/andrea13-12 (repos destacados: `sistemaHistoriaClinica`, `SuperFind`, `tekup.github.io`)
- LinkedIn: https://linkedin.com/in/andrea-torres-cerdan
- Email: andreamelissa.tc@gmail.com
