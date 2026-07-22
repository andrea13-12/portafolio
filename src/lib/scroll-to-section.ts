import type { MouseEvent } from "react"

/**
 * Scrolls to an in-page section without writing the `#id` into the address bar.
 * Smoothness comes from `scroll-behavior` in globals.css, so `prefers-reduced-motion`
 * is respected automatically. Focus is moved to the target so keyboard users continue
 * tabbing from the section instead of from the nav link.
 */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return

  const target = document.getElementById(href.slice(1))
  if (!target) return

  event.preventDefault()

  // Focus first: moving focus mid-animation cancels an in-flight smooth scroll in Chrome.
  target.setAttribute("tabindex", "-1")
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: "start" })
}
