"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CourseCard } from "@/components/course-card"
import { GlassCard } from "@/components/glass-card"
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List,
  ChevronDown,
  BookOpen,
  Clock,
  Trophy,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"

const courses = [
  {
    id: 1,
    title: "AWS Solutions Architect Professional",
    description: "Master advanced AWS architectures, design patterns, and best practices for enterprise-scale cloud solutions.",
    instructor: "Sarah Chen",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    progress: 68,
    duration: "45 hours",
    lessons: 120,
    rating: 4.9,
    students: 12500,
    level: "Advanced" as const,
    tags: ["AWS", "Architecture", "Enterprise"],
    isEnrolled: true,
  },
  {
    id: 2,
    title: "Kubernetes Administration & Security",
    description: "Deploy, manage, and secure containerized applications at scale with Kubernetes best practices.",
    instructor: "Michael Torres",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    progress: 45,
    duration: "38 hours",
    lessons: 95,
    rating: 4.8,
    students: 8900,
    level: "Intermediate" as const,
    tags: ["Kubernetes", "DevOps", "Security"],
    isEnrolled: true,
  },
  {
    id: 3,
    title: "Terraform Infrastructure as Code",
    description: "Build and manage cloud infrastructure using Terraform with modules, state management, and CI/CD integration.",
    instructor: "Emily Rodriguez",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    progress: 82,
    duration: "32 hours",
    lessons: 78,
    rating: 4.9,
    students: 10200,
    level: "Intermediate" as const,
    tags: ["Terraform", "IaC", "Cloud"],
    isEnrolled: true,
  },
  {
    id: 4,
    title: "Serverless Architecture Patterns",
    description: "Design and implement event-driven serverless applications using AWS Lambda, API Gateway, and DynamoDB.",
    instructor: "David Kim",
    thumbnail: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80",
    progress: 0,
    duration: "28 hours",
    lessons: 65,
    rating: 4.7,
    students: 6800,
    level: "Intermediate" as const,
    tags: ["Serverless", "AWS Lambda", "Event-Driven"],
    isEnrolled: false,
  },
  {
    id: 5,
    title: "Cloud Security Fundamentals",
    description: "Implement security best practices across cloud platforms including identity management, encryption, and compliance.",
    instructor: "Lisa Wang",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    progress: 0,
    duration: "35 hours",
    lessons: 88,
    rating: 4.8,
    students: 9500,
    level: "Beginner" as const,
    tags: ["Security", "IAM", "Compliance"],
    isEnrolled: false,
  },
  {
    id: 6,
    title: "Docker & Container Orchestration",
    description: "Master containerization from basics to advanced orchestration with Docker Swarm and container best practices.",
    instructor: "James Wilson",
    thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&q=80",
    progress: 0,
    duration: "26 hours",
    lessons: 62,
    rating: 4.6,
    students: 7200,
    level: "Beginner" as const,
    tags: ["Docker", "Containers", "DevOps"],
    isEnrolled: false,
  },
]

const categories = ["All Courses", "AWS", "DevOps", "Security", "Containers", "IaC"]
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Courses")
  const [selectedLevel, setSelectedLevel] = useState("All Levels")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  const enrolledCourses = courses.filter((c) => c.isEnrolled)
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "All Courses" || course.tags.includes(selectedCategory)
    const matchesLevel = selectedLevel === "All Levels" || course.level === selectedLevel
    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerChildren}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Course Catalog</h1>
        <p className="text-muted-foreground mt-1">
          Explore our comprehensive cloud engineering curriculum
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Enrolled</p>
            <p className="text-xl font-bold text-foreground">{enrolledCourses.length}</p>
          </div>
        </GlassCard>
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/30">
            <Clock className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Hours Remaining</p>
            <p className="text-xl font-bold text-foreground">87</p>
          </div>
        </GlassCard>
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
            <Trophy className="w-5 h-5 text-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-xl font-bold text-foreground">4</p>
          </div>
        </GlassCard>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses, topics, or instructors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-lg bg-secondary/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "flex items-center gap-2 px-4 py-3 rounded-lg border border-border/50 transition-colors",
            showFilters ? "bg-primary/10 border-primary/50 text-primary" : "bg-secondary/50 text-foreground"
          )}
        >
          <Filter className="w-5 h-5" />
          Filters
          <ChevronDown className={cn("w-4 h-4 transition-transform", showFilters && "rotate-180")} />
        </button>

        {/* View Mode */}
        <div className="flex gap-1 p-1 rounded-lg bg-secondary/50 border border-border/50">
          <button
            onClick={() => setViewMode("grid")}
            className={cn(
              "p-2 rounded-md transition-colors",
              viewMode === "grid" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "p-2 rounded-md transition-colors",
              viewMode === "list" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Expandable Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <GlassCard className="p-4">
              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm transition-colors",
                          selectedCategory === cat
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Level</p>
                  <div className="flex flex-wrap gap-2">
                    {levels.map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedLevel(level)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm transition-colors",
                          selectedLevel === level
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* My Courses Section */}
      {enrolledCourses.length > 0 && (
        <motion.div variants={fadeInUp}>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            My Courses
          </h2>
          <div className={cn(
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              : "space-y-4"
          )}>
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </motion.div>
      )}

      {/* All Courses */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-lg font-semibold text-foreground mb-4">
          {searchQuery || selectedCategory !== "All Courses" || selectedLevel !== "All Levels"
            ? `Found ${filteredCourses.length} courses`
            : "Explore More Courses"}
        </h2>
        <motion.div
          variants={staggerChildren}
          className={cn(
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              : "space-y-4"
          )}
        >
          {filteredCourses.map((course) => (
            <motion.div key={course.id} variants={fadeInUp}>
              <CourseCard {...course} />
            </motion.div>
          ))}
        </motion.div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No courses found matching your criteria.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
