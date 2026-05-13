"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ProgressBarProps {
  progress: number
  label?: string
  showPercentage?: boolean
  size?: "sm" | "md" | "lg"
  color?: "cyan" | "blue" | "green" | "purple"
  animated?: boolean
  className?: string
}

export function AnimatedProgressBar({
  progress,
  label,
  showPercentage = true,
  size = "md",
  color = "cyan",
  animated = true,
  className,
}: ProgressBarProps) {
  const sizeStyles = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  }

  const colorStyles = {
    cyan: "from-cyan-500 to-cyan-300",
    blue: "from-blue-600 to-blue-400",
    green: "from-emerald-500 to-emerald-300",
    purple: "from-purple-500 to-purple-300",
  }

  const glowColors = {
    cyan: "shadow-[0_0_10px_rgba(0,200,255,0.5)]",
    blue: "shadow-[0_0_10px_rgba(60,130,255,0.5)]",
    green: "shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    purple: "shadow-[0_0_10px_rgba(168,85,247,0.5)]",
  }

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm font-medium text-foreground/80">{label}</span>
          )}
          {showPercentage && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-mono text-primary"
            >
              {Math.round(progress)}%
            </motion.span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden",
          "bg-secondary/50",
          sizeStyles[size]
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          transition={{
            duration: animated ? 1 : 0,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className={cn(
            "h-full rounded-full",
            "bg-gradient-to-r",
            colorStyles[color],
            glowColors[color]
          )}
        >
          {animated && (
            <motion.div
              className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}

interface CircularProgressProps {
  progress: number
  size?: number
  strokeWidth?: number
  color?: "cyan" | "blue" | "green" | "purple"
  showValue?: boolean
  label?: string
}

export function CircularProgress({
  progress,
  size = 120,
  strokeWidth = 8,
  color = "cyan",
  showValue = true,
  label,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  const colorStyles = {
    cyan: "stroke-cyan-400",
    blue: "stroke-blue-500",
    green: "stroke-emerald-500",
    purple: "stroke-purple-500",
  }

  const glowFilters = {
    cyan: "drop-shadow(0 0 6px rgba(0,200,255,0.6))",
    blue: "drop-shadow(0 0 6px rgba(60,130,255,0.6))",
    green: "drop-shadow(0 0 6px rgba(16,185,129,0.6))",
    purple: "drop-shadow(0 0 6px rgba(168,85,247,0.6))",
  }

  return (
    <div className="relative inline-flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary/30"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={colorStyles[color]}
          style={{
            filter: glowFilters[color],
          }}
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold text-foreground"
          >
            {Math.round(progress)}%
          </motion.span>
          {label && (
            <span className="text-xs text-muted-foreground mt-1">{label}</span>
          )}
        </div>
      )}
    </div>
  )
}
