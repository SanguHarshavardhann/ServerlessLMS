"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/glass-card"
import { AnimatedProgressBar, CircularProgress } from "@/components/animated-progress"
import { MiniCourseCard } from "@/components/course-card"
import { LambdaWorkflowCard, DynamoDBWidget, EventBridgeCard } from "@/components/aws-widgets"
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Flame,
  TrendingUp,
  Target,
  Calendar,
  Play,
  ChevronRight,
  Sparkles
} from "lucide-react"
import Link from "next/link"

const stats = [
  {
    label: "Courses Enrolled",
    value: "12",
    change: "+2 this month",
    icon: BookOpen,
    color: "from-cyan-500 to-blue-500",
  },
  {
    label: "Hours Learned",
    value: "156",
    change: "+24 this week",
    icon: Clock,
    color: "from-emerald-500 to-teal-500",
  },
  {
    label: "Certifications",
    value: "4",
    change: "1 in progress",
    icon: Trophy,
    color: "from-yellow-500 to-orange-500",
  },
  {
    label: "Learning Streak",
    value: "21",
    change: "days",
    icon: Flame,
    color: "from-red-500 to-pink-500",
  },
]

const continueLearning = [
  {
    title: "AWS Solutions Architect",
    progress: 68,
    lessonsComplete: 34,
    totalLessons: 50,
    nextLesson: "VPC Design Patterns",
  },
  {
    title: "Kubernetes Deep Dive",
    progress: 45,
    lessonsComplete: 18,
    totalLessons: 40,
    nextLesson: "Pod Networking",
  },
  {
    title: "Terraform Infrastructure",
    progress: 82,
    lessonsComplete: 41,
    totalLessons: 50,
    nextLesson: "State Management",
  },
]

const upcomingEvents = [
  {
    title: "Live: AWS re:Invent Recap",
    date: "Today, 3:00 PM",
    type: "Webinar",
  },
  {
    title: "Mock Interview Session",
    date: "Tomorrow, 10:00 AM",
    type: "Interview Prep",
  },
  {
    title: "Cloud Architecture Workshop",
    date: "Dec 15, 2:00 PM",
    type: "Workshop",
  },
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

export default function DashboardPage() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerChildren}
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={fadeInUp} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Welcome back, John! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            {"You're making great progress. Keep up the momentum!"}
          </p>
        </div>
        <Link href="/dashboard/courses">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium"
          >
            <Play className="w-4 h-4" />
            Continue Learning
          </motion.button>
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerChildren}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div key={stat.label} variants={fadeInUp}>
            <GlassCard className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                  <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} bg-opacity-20`}>
                  <stat.icon className="w-6 h-6 text-foreground" />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Continue Learning
              </h2>
              <Link
                href="/dashboard/courses"
                className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-1">
              {continueLearning.map((course) => (
                <MiniCourseCard key={course.title} {...course} />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Progress Overview */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Weekly Progress
            </h2>
            <div className="flex justify-center mb-6">
              <CircularProgress
                progress={72}
                size={140}
                color="cyan"
                label="Weekly Goal"
              />
            </div>
            <div className="space-y-4">
              <AnimatedProgressBar
                progress={85}
                label="Coding Challenges"
                size="sm"
                color="blue"
              />
              <AnimatedProgressBar
                progress={60}
                label="Video Lessons"
                size="sm"
                color="green"
              />
              <AnimatedProgressBar
                progress={45}
                label="Practice Labs"
                size="sm"
                color="purple"
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* AWS Services & Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cloud Services */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-orange-500/20">
              <Sparkles className="w-4 h-4 text-orange-400" />
            </span>
            Your Cloud Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <LambdaWorkflowCard
              title="user-auth-handler"
              runtime="Node.js 18.x"
              memory="256 MB"
              timeout="30s"
              invocations={15234}
              status="active"
            />
            <DynamoDBWidget
              tableName="UserProgress"
              itemCount={45678}
              readCapacity={100}
              writeCapacity={50}
              size="2.4 GB"
            />
            <EventBridgeCard
              ruleName="course-completion"
              source="learning.events"
              targets={3}
              events24h={892}
              status="enabled"
            />
            <LambdaWorkflowCard
              title="analytics-processor"
              runtime="Python 3.11"
              memory="512 MB"
              timeout="60s"
              invocations={8921}
              status="active"
            />
          </div>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6 h-full">
            <h2 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Upcoming Events
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, i) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm">{event.title}</h4>
                    <p className="text-xs text-muted-foreground">{event.date}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs bg-secondary/50 text-muted-foreground">
                      {event.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  )
}
