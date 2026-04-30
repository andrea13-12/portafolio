"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

interface AnimatedProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Animated({ children, delay = 0, className }: AnimatedProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
