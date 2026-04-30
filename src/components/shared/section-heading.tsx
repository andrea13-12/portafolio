import { cn } from "@/lib/utils"

type Accent = "primary" | "secondary" | "accent" | "brand"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  accent?: Accent
  className?: string
}

const eyebrowClass: Record<Accent, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-amber-600",
  brand: "text-brand",
}

const dotClass: Record<Accent, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
  brand: "bg-brand",
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  accent = "primary",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest",
          eyebrowClass[accent]
        )}
      >
        <span className={cn("inline-block h-1.5 w-1.5 rounded-full", dotClass[accent])} />
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-brand leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">
          {description}
        </p>
      ) : null}
    </div>
  )
}
