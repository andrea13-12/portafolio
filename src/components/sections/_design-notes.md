# Design contract — Andrea Torres portfolio

Editorial, typography-led, generous whitespace, restrained color. Mobile-first. AA always.

## Tokens (defined in `globals.css`)
Colors: `background`, `foreground`, `card`, `card-foreground`, `muted`, `muted-foreground`, `border`, `accent` (#D97757), `accent-foreground`, `ring`.
Fonts: `font-sans` (Geist), `font-serif` (Fraunces — display/quotes), `font-mono` (Geist Mono — code/labels).
Radius: `--radius: 1rem` → use `rounded-2xl` for cards, `rounded-full` for pills.

## Layout
- Section: `py-24 md:py-32` (vertical rhythm, never tighter).
- Container: `max-w-5xl mx-auto px-6 md:px-8`.
- Grid: 1 col mobile → 2 cols `md:` for project/skill cards. Gaps `gap-6 md:gap-8`.
- Section header pattern: small mono uppercase eyebrow (`text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground`) + serif title.

## Typography scale
- Hero display: `font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95]`. Use italic Fraunces for one accent word.
- Section title: `font-serif text-4xl md:text-5xl tracking-tight leading-tight`.
- Body: `text-base md:text-lg leading-relaxed text-muted-foreground` (long-form `max-w-2xl`).
- Eyebrow / labels: `font-mono text-xs uppercase tracking-[0.2em]`.
- Numbers / dates: `font-mono text-sm text-muted-foreground tabular-nums`.

## Components
- **Card**: `bg-card text-card-foreground border border-border rounded-2xl p-6 md:p-8`. Hover: `hover:border-foreground/20 transition-colors duration-300`.
- **Pill / tag**: `inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-mono text-muted-foreground`.
- **Primary button**: `bg-foreground text-background rounded-full px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors`.
- **Ghost link**: underline-on-hover with accent color, `decoration-accent underline-offset-4`.
- **Divider**: `h-px bg-border w-full`.

## Motion (use `motion`)
- Defaults: `initial={{ opacity: 0, y: 16 }}`, `animate/whileInView={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}`.
- Stagger children: `0.06s`. Viewport: `{ once: true, margin: "-10%" }`.
- Micro-interactions only on hover/focus — no parallax, no loops.
- Always honor `prefers-reduced-motion` (CSS already handles it globally).

## Accessibility
- Contrast AA verified for text on `background`, `card`, `muted`, and `accent` surfaces.
- All interactive elements receive `:focus-visible` ring (global outline).
- Semantic headings `h1` once, then `h2` per section. Landmarks: `main`, `nav`, `footer`.
- Images: `alt` always; decorative → `alt=""`.
