"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/glass-card"
import { AnimatedProgressBar, CircularProgress } from "@/components/animated-progress"
import { cn } from "@/lib/utils"
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  BookOpen,
  Target,
  Calendar,
  Activity,
  Flame,
  Trophy,
  Zap
} from "lucide-react"

const weeklyData = [
  { day: "Mon", hours: 2.5, lessons: 8 },
  { day: "Tue", hours: 3.2, lessons: 12 },
  { day: "Wed", hours: 1.8, lessons: 5 },
  { day: "Thu", hours: 4.1, lessons: 15 },
  { day: "Fri", hours: 2.9, lessons: 10 },
  { day: "Sat", hours: 5.2, lessons: 18 },
  { day: "Sun", hours: 3.6, lessons: 13 },
]

const monthlyStats = [
  { label: "Total Hours", value: "68", change: "+12%", isPositive: true },
  { label: "Lessons Completed", value: "156", change: "+8%", isPositive: true },
  { label: "Avg. Quiz Score", value: "87%", change: "+5%", isPositive: true },
  { label: "Streak Days", value: "21", change: "Best: 45", isPositive: true },
]

const courseProgress = [
  { name: "AWS Solutions Architect", progress: 68, color: "cyan" as const },
  { name: "Kubernetes Admin", progress: 45, color: "blue" as const },
  { name: "Terraform IaC", progress: 82, color: "green" as const },
  { name: "Cloud Security", progress: 23, color: "purple" as const },
]

const achievements = [
  { title: "First Certificate", icon: Trophy, unlocked: true, date: "Dec 2024" },
  { title: "7-Day Streak", icon: Flame, unlocked: true, date: "Nov 2024" },
  { title: "100 Lessons", icon: BookOpen, unlocked: true, date: "Nov 2024" },
  { title: "Speed Learner", icon: Zap, unlocked: false, date: null },
]

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export default function AnalyticsPage() {
  const maxHours = Math.max(...weeklyData.map((d) => d.hours))

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerChildren}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
          <span className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
            <BarChart3 className="w-6 h-6 text-primary-foreground" />
          </span>
          Learning Analytics
        </h1>
        <p className="text-muted-foreground mt-2">
          Track your progress and identify areas for improvement
        </p>
      </motion.div>

      {/* Monthly Stats */}
      <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {monthlyStats.map((stat) => (
          <GlassCard key={stat.label} className="p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
            <p className={cn(
              "text-sm mt-2 flex items-center gap-1",
              stat.isPositive ? "text-emerald-400" : "text-red-400"
            )}>
              {stat.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {stat.change}
            </p>
          </GlassCard>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity Chart */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Weekly Activity
              </h2>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-accent" />
                  Hours
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-chart-2" />
                  Lessons
                </span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-48 mb-4">
              {weeklyData.map((day, i) => (
                <motion.div
                  key={day.day}
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div className="relative w-full flex-1 flex items-end justify-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(day.hours / maxHours) * 100}%` }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                      className="w-4 rounded-t-md bg-gradient-to-t from-primary to-accent shadow-[0_0_10px_rgba(0,200,255,0.3)]"
                    />
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(day.lessons / 20) * 100}%` }}
                      transition={{ delay: i * 0.1 + 0.4, duration: 0.5 }}
                      className="w-4 rounded-t-md bg-chart-2 opacity-70"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">23.3h</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">81</p>
                <p className="text-xs text-muted-foreground">Lessons</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">+18%</p>
                <p className="text-xs text-muted-foreground">vs Last Week</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Overall Progress */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6 h-full">
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-accent" />
              Monthly Goal
            </h2>
            <div className="flex justify-center mb-6">
              <CircularProgress
                progress={72}
                size={160}
                strokeWidth={12}
                color="cyan"
                label="Complete"
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Target Hours</span>
                <span className="font-mono text-foreground">80h</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Completed</span>
                <span className="font-mono text-primary">58h</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Remaining</span>
                <span className="font-mono text-foreground">22h</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Course Progress & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Course Progress
            </h2>
            <div className="space-y-5">
              {courseProgress.map((course) => (
                <div key={course.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-foreground">{course.name}</span>
                    <span className="text-sm font-mono text-primary">{course.progress}%</span>
                  </div>
                  <AnimatedProgressBar
                    progress={course.progress}
                    size="md"
                    color={course.color}
                    showPercentage={false}
                  />
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Achievements */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Achievements
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.title}
                  whileHover={achievement.unlocked ? { scale: 1.02 } : undefined}
                  className={cn(
                    "p-4 rounded-lg border text-center transition-all",
                    achievement.unlocked
                      ? "bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30"
                      : "bg-secondary/20 border-border/30 opacity-50"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center",
                    achievement.unlocked
                      ? "bg-gradient-to-br from-yellow-500 to-orange-500"
                      : "bg-secondary"
                  )}>
                    <achievement.icon className={cn(
                      "w-6 h-6",
                      achievement.unlocked ? "text-white" : "text-muted-foreground"
                    )} />
                  </div>
                  <p className={cn(
                    "font-medium text-sm",
                    achievement.unlocked ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {achievement.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {achievement.date || "Locked"}
                  </p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Learning Heatmap */}
      <motion.div variants={fadeInUp}>
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Learning Streak Calendar
          </h2>
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {Array.from({ length: 52 }).map((_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, dayIndex) => {
                    const intensity = Math.random()
                    return (
                      <motion.div
                        key={dayIndex}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (weekIndex * 7 + dayIndex) * 0.002 }}
                        className={cn(
                          "w-3 h-3 rounded-sm",
                          intensity > 0.8
                            ? "bg-primary shadow-[0_0_4px_rgba(0,200,255,0.5)]"
                            : intensity > 0.6
                            ? "bg-primary/70"
                            : intensity > 0.4
                            ? "bg-primary/40"
                            : intensity > 0.2
                            ? "bg-primary/20"
                            : "bg-secondary/30"
                        )}
                        title={`Week ${weekIndex + 1}, Day ${dayIndex + 1}`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-secondary/30" />
              <div className="w-3 h-3 rounded-sm bg-primary/20" />
              <div className="w-3 h-3 rounded-sm bg-primary/40" />
              <div className="w-3 h-3 rounded-sm bg-primary/70" />
              <div className="w-3 h-3 rounded-sm bg-primary" />
            </div>
            <span>More</span>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
