"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: "cyan" | "blue" | "purple"
  hover?: boolean
}

export function GlassCard({
  children,
  className,
  glowColor = "cyan",
  hover = true,
}: GlassCardProps) {
  const glowStyles = {
    cyan: "hover:shadow-[0_0_30px_rgba(0,200,255,0.15)]",
    blue: "hover:shadow-[0_0_30px_rgba(60,130,255,0.15)]",
    purple: "hover:shadow-[0_0_30px_rgba(150,100,255,0.15)]",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={hover ? { scale: 1.02, y: -5 } : undefined}
      className={cn(
        "relative overflow-hidden rounded-xl",
        "bg-card/60 backdrop-blur-xl",
        "border border-border/50",
        hover && glowStyles[glowColor],
        "transition-all duration-300",
        className
      )}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

interface NeonBorderCardProps {
  children: React.ReactNode
  className?: string
}

export function NeonBorderCard({ children, className }: NeonBorderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative p-[1px] rounded-xl overflow-hidden",
        "bg-gradient-to-br from-primary via-accent to-chart-3",
        className
      )}
    >
      <div className="bg-card rounded-xl h-full">
        {children}
      </div>
    </motion.div>
  )
}
