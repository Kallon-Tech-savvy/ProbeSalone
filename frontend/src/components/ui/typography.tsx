import { cn } from "@/lib/utils"
import React from "react"

export const Heading = ({
  children,
  level = 1,
  className
}: {
  children: React.ReactNode,
  level?: 1 | 2 | 3 | 4,
  className?: string
}) => {
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements
  const styles = {
    1: "text-4xl md:text-6xl font-sora font-bold tracking-tight",
    2: "text-3xl md:text-4xl font-sora font-bold tracking-tight",
    3: "text-2xl md:text-3xl font-sora font-bold",
    4: "text-xl md:text-2xl font-sora font-semibold",
  }

  return (
    <Tag className={cn(styles[level], className)}>
      {children}
    </Tag>
  )
}

export const Text = ({
  children,
  variant = 'body',
  className
}: {
  children: React.ReactNode,
  variant?: 'body' | 'editorial' | 'caption',
  className?: string
}) => {
  const styles = {
    body: "text-base md:text-lg font-inter leading-relaxed",
    editorial: "text-lg md:text-xl font-georgia italic leading-relaxed",
    caption: "text-sm font-inter text-navy/60 uppercase tracking-widest",
  }

  return (
    <p className={cn(styles[variant], className)}>
      {children}
    </p>
  )
}
