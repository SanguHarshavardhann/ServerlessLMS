"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { GlassCard, NeonBorderCard } from "@/components/glass-card"
import { AnimatedProgressBar, CircularProgress } from "@/components/animated-progress"
import { cn } from "@/lib/utils"
import {
  Code2,
  Brain,
  Sparkles,
  Play,
  ChevronRight,
  Clock,
  Target,
  Trophy,
  Lightbulb,
  Terminal,
  MessageSquare,
  CheckCircle,
  XCircle,
  Zap,
  Star,
  RotateCcw,
  Send
} from "lucide-react"

const interviewTopics = [
  {
    id: 1,
    title: "System Design",
    description: "Design scalable distributed systems",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    questions: 45,
    completed: 12,
  },
  {
    id: 2,
    title: "Data Structures",
    description: "Arrays, trees, graphs, and more",
    icon: Code2,
    color: "from-cyan-500 to-blue-500",
    questions: 80,
    completed: 35,
  },
  {
    id: 3,
    title: "AWS Services",
    description: "In-depth AWS architecture questions",
    icon: Sparkles,
    color: "from-orange-500 to-yellow-500",
    questions: 60,
    completed: 28,
  },
  {
    id: 4,
    title: "Behavioral",
    description: "STAR method responses",
    icon: MessageSquare,
    color: "from-emerald-500 to-teal-500",
    questions: 30,
    completed: 15,
  },
]

const mockQuestions = [
  {
    id: 1,
    question: "Design a URL shortening service like bit.ly",
    difficulty: "Medium",
    category: "System Design",
    timeLimit: "45 min",
    attempts: 3,
    bestScore: 85,
  },
  {
    id: 2,
    question: "Implement LRU Cache with O(1) operations",
    difficulty: "Hard",
    category: "Data Structures",
    timeLimit: "30 min",
    attempts: 5,
    bestScore: 92,
  },
  {
    id: 3,
    question: "Design a real-time notification system using AWS",
    difficulty: "Hard",
    category: "AWS Services",
    timeLimit: "45 min",
    attempts: 2,
    bestScore: 78,
  },
]

const aiConversation = [
  {
    role: "ai",
    content: "Welcome! I'm your AI interview coach. Let's practice a system design question. Design a distributed rate limiter. How would you approach this?"
  },
  {
    role: "user",
    content: "I'd start by clarifying requirements - what's the scale we're targeting and what algorithms should we consider?"
  },
  {
    role: "ai",
    content: "Great clarifying questions! Let's assume 10M requests/second globally. Consider token bucket or sliding window algorithms. What are the trade-offs?"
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

export default function InterviewPrepPage() {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null)
  const [userMessage, setUserMessage] = useState("")
  const [messages, setMessages] = useState(aiConversation)
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return
    
    setMessages([...messages, { role: "user", content: userMessage }])
    setUserMessage("")
    setIsTyping(true)
    
    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        content: "Excellent point! For a distributed rate limiter, we need to consider consistency vs availability trade-offs. Redis is commonly used for this. Would you like to discuss the implementation details?",
      },
    ])
    setIsTyping(false)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-secondary text-muted-foreground"
    }
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerChildren}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={fadeInUp} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
            <span className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </span>
            AI Interview Prep
          </h1>
          <p className="text-muted-foreground mt-2">
            Practice with our AI coach and ace your cloud engineering interviews
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium"
        >
          <Zap className="w-4 h-4" />
          Start Mock Interview
        </motion.button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="p-4 text-center">
          <Target className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">156</p>
          <p className="text-xs text-muted-foreground">Questions Solved</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">42h</p>
          <p className="text-xs text-muted-foreground">Practice Time</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">87%</p>
          <p className="text-xs text-muted-foreground">Avg Score</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Star className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">12</p>
          <p className="text-xs text-muted-foreground">Mock Interviews</p>
        </GlassCard>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topics */}
        <motion.div variants={fadeInUp} className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Practice Topics</h2>
          {interviewTopics.map((topic) => (
            <motion.div
              key={topic.id}
              whileHover={{ scale: 1.02, x: 4 }}
              onClick={() => setSelectedTopic(topic.id)}
              className={cn(
                "glass-card p-4 cursor-pointer transition-all",
                selectedTopic === topic.id && "border-primary/50 bg-primary/5"
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2.5 rounded-lg bg-gradient-to-br", topic.color)}>
                  <topic.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{topic.title}</h3>
                  <p className="text-xs text-muted-foreground">{topic.description}</p>
                  <div className="mt-2">
                    <AnimatedProgressBar
                      progress={(topic.completed / topic.questions) * 100}
                      size="sm"
                      color="cyan"
                      showPercentage={false}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {topic.completed}/{topic.questions} completed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Chat Interface */}
        <motion.div variants={fadeInUp} className="lg:col-span-2">
          <NeonBorderCard className="h-[500px] flex flex-col">
            <div className="p-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AI Interview Coach</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Online - Ready to practice
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex gap-3",
                      msg.role === "user" && "flex-row-reverse"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                      msg.role === "ai"
                        ? "bg-gradient-to-br from-primary to-accent"
                        : "bg-secondary"
                    )}>
                      {msg.role === "ai" ? (
                        <Sparkles className="w-4 h-4 text-primary-foreground" />
                      ) : (
                        <span className="text-xs font-bold">JD</span>
                      )}
                    </div>
                    <div className={cn(
                      "max-w-[80%] p-3 rounded-lg",
                      msg.role === "ai"
                        ? "bg-secondary/50 text-foreground"
                        : "bg-primary/10 border border-primary/30 text-foreground"
                    )}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-secondary/50 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your response..."
                  className="flex-1 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  className="p-2.5 rounded-lg bg-primary text-primary-foreground"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="flex gap-2 mt-2">
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors">
                  <Lightbulb className="w-3 h-3" />
                  Get Hint
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors">
                  <RotateCcw className="w-3 h-3" />
                  New Question
                </button>
              </div>
            </div>
          </NeonBorderCard>
        </motion.div>
      </div>

      {/* Recent Practice Questions */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Practice Questions</h2>
        <div className="space-y-3">
          {mockQuestions.map((q) => (
            <GlassCard key={q.id} className="p-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-secondary/50">
                    <Terminal className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{q.question}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs border",
                        getDifficultyColor(q.difficulty)
                      )}>
                        {q.difficulty}
                      </span>
                      <span className="text-xs text-muted-foreground">{q.category}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {q.timeLimit}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Best Score</p>
                    <p className="text-lg font-bold text-primary">{q.bestScore}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Attempts</p>
                    <p className="text-lg font-bold text-foreground">{q.attempts}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Play className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
