"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { AnimatedProgressBar } from "./animated-progress"
import { Play, Clock, BookOpen, Star, Users, CheckCircle } from "lucide-react"

interface CourseCardProps {
  title: string
  description: string
  instructor: string
  thumbnail: string
  progress: number
  duration: string
  lessons: number
  rating: number
  students: number
  level: "Beginner" | "Intermediate" | "Advanced"
  tags: string[]
  isEnrolled?: boolean
  className?: string
}

export function CourseCard({
  title,
  description,
  instructor,
  thumbnail,
  progress,
  duration,
  lessons,
  rating,
  students,
  level,
  tags,
  isEnrolled = false,
  className,
}: CourseCardProps) {
  const levelColors = {
    Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group glass-card rounded-xl overflow-hidden",
        "border border-border/50 hover:border-primary/50",
        "transition-all duration-300",
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{
            backgroundImage: `url(${thumbnail})`,
            backgroundColor: "oklch(0.15 0.02 250)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        
        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-full bg-primary/90 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-primary/30"
        >
          <Play className="w-6 h-6 fill-current" />
        </motion.button>

        {/* Level Badge */}
        <span className={cn(
          "absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium border",
          levelColors[level]
        )}>
          {level}
        </span>

        {/* Duration */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/60 text-white text-xs">
          <Clock className="w-3 h-3" />
          {duration}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full text-xs bg-secondary/50 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{lessons} lessons</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{students.toLocaleString()}</span>
          </div>
        </div>

        {/* Progress or Enroll */}
        {isEnrolled ? (
          <div className="space-y-2">
            <AnimatedProgressBar
              progress={progress}
              size="sm"
              color="cyan"
              showPercentage={false}
            />
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{progress}% complete</span>
              {progress === 100 && (
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle className="w-3 h-3" />
                  Completed
                </span>
              )}
            </div>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Enroll Now
          </motion.button>
        )}

        {/* Instructor */}
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 flex items-center justify-center text-xs font-bold">
            {instructor.split(" ").map((n) => n[0]).join("")}
          </div>
          <span className="text-sm text-muted-foreground">{instructor}</span>
        </div>
      </div>
    </motion.div>
  )
}

interface MiniCourseCardProps {
  title: string
  progress: number
  lessonsComplete: number
  totalLessons: number
  nextLesson: string
}

export function MiniCourseCard({
  title,
  progress,
  lessonsComplete,
  totalLessons,
  nextLesson,
}: MiniCourseCardProps) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer"
    >
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center">
        <BookOpen className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground text-sm truncate">{title}</h4>
        <p className="text-xs text-muted-foreground truncate">
          Next: {nextLesson}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex-1 h-1 rounded-full bg-secondary/50 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {lessonsComplete}/{totalLessons}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
