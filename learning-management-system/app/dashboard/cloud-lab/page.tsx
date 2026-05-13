"use client"

import { motion } from "framer-motion"
import { GlassCard, NeonBorderCard } from "@/components/glass-card"
import { LambdaWorkflowCard, DynamoDBWidget, EventBridgeCard, APIGatewayCard } from "@/components/aws-widgets"
import { cn } from "@/lib/utils"
import {
  Cloud,
  Play,
  Square,
  RotateCcw,
  Terminal,
  Server,
  Database,
  Zap,
  GitBranch,
  Activity,
  ChevronRight,
  ExternalLink,
  Copy,
  Check
} from "lucide-react"
import { useState } from "react"

const labEnvironments = [
  {
    id: 1,
    name: "AWS Production Sandbox",
    status: "running",
    services: 12,
    region: "us-east-1",
    uptime: "2h 34m",
  },
  {
    id: 2,
    name: "Kubernetes Dev Cluster",
    status: "stopped",
    services: 8,
    region: "us-west-2",
    uptime: "-",
  },
  {
    id: 3,
    name: "Serverless Testing",
    status: "running",
    services: 6,
    region: "eu-west-1",
    uptime: "45m",
  },
]

const architectureNodes = [
  { id: "api", label: "API Gateway", type: "gateway", x: 10, y: 50 },
  { id: "lambda1", label: "Auth Lambda", type: "lambda", x: 30, y: 30 },
  { id: "lambda2", label: "Process Lambda", type: "lambda", x: 30, y: 70 },
  { id: "dynamo", label: "DynamoDB", type: "database", x: 55, y: 30 },
  { id: "sqs", label: "SQS Queue", type: "queue", x: 55, y: 70 },
  { id: "lambda3", label: "Worker Lambda", type: "lambda", x: 80, y: 70 },
  { id: "s3", label: "S3 Bucket", type: "storage", x: 80, y: 30 },
]

const connections = [
  { from: "api", to: "lambda1" },
  { from: "api", to: "lambda2" },
  { from: "lambda1", to: "dynamo" },
  { from: "lambda2", to: "sqs" },
  { from: "sqs", to: "lambda3" },
  { from: "lambda3", to: "s3" },
  { from: "lambda1", to: "s3" },
]

const terminalLogs = [
  { time: "14:32:01", level: "INFO", message: "Lambda function user-auth-handler invoked" },
  { time: "14:32:02", level: "INFO", message: "DynamoDB query executed successfully (12ms)" },
  { time: "14:32:02", level: "INFO", message: "JWT token generated for user: john@example.com" },
  { time: "14:32:03", level: "INFO", message: "Response sent with status 200" },
  { time: "14:32:15", level: "WARN", message: "High latency detected in process-data Lambda (250ms)" },
  { time: "14:32:16", level: "INFO", message: "SQS message published to analytics-queue" },
  { time: "14:32:18", level: "INFO", message: "Worker Lambda processing batch of 15 events" },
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

export default function CloudLabPage() {
  const [copied, setCopied] = useState(false)
  const [selectedEnv, setSelectedEnv] = useState(1)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "gateway":
        return Server
      case "lambda":
        return Zap
      case "database":
        return Database
      case "queue":
        return GitBranch
      case "storage":
        return Cloud
      default:
        return Cloud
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
            <span className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500">
              <Cloud className="w-6 h-6 text-white" />
            </span>
            Cloud Lab
          </h1>
          <p className="text-muted-foreground mt-2">
            Hands-on cloud infrastructure practice environment
          </p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/50 bg-secondary/30 text-foreground hover:bg-secondary/50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Lab
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium"
          >
            <Play className="w-4 h-4" />
            Launch Lab
          </motion.button>
        </div>
      </motion.div>

      {/* Lab Environments */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-lg font-semibold text-foreground mb-4">Lab Environments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {labEnvironments.map((env) => (
            <motion.div
              key={env.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedEnv(env.id)}
              className={cn(
                "glass-card p-5 cursor-pointer transition-all",
                selectedEnv === env.id && "border-primary/50 bg-primary/5"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    env.status === "running"
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-muted-foreground"
                  )} />
                  <span className="text-sm capitalize text-muted-foreground">{env.status}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{env.region}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{env.name}</h3>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{env.services} services</span>
                <span className="text-muted-foreground">Uptime: {env.uptime}</span>
              </div>
              <div className="flex gap-2 mt-4">
                {env.status === "running" ? (
                  <button className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm hover:bg-red-500/20 transition-colors">
                    <Square className="w-3 h-3" />
                    Stop
                  </button>
                ) : (
                  <button className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm hover:bg-emerald-500/20 transition-colors">
                    <Play className="w-3 h-3" />
                    Start
                  </button>
                )}
                <button className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-secondary/50 text-muted-foreground text-sm hover:text-foreground transition-colors">
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Architecture Visualization */}
      <motion.div variants={fadeInUp}>
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Event-Driven Architecture
            </h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-muted-foreground">Live</span>
            </div>
          </div>

          {/* Architecture Diagram */}
          <div className="relative h-64 bg-secondary/20 rounded-lg border border-border/50 overflow-hidden">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full">
              {connections.map((conn, i) => {
                const from = architectureNodes.find((n) => n.id === conn.from)
                const to = architectureNodes.find((n) => n.id === conn.to)
                if (!from || !to) return null
                return (
                  <motion.line
                    key={i}
                    x1={`${from.x + 5}%`}
                    y1={`${from.y}%`}
                    x2={`${to.x - 5}%`}
                    y2={`${to.y}%`}
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.5 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  />
                )
              })}
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="oklch(0.75 0.18 200)" />
                  <stop offset="100%" stopColor="oklch(0.7 0.2 180)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Nodes */}
            {architectureNodes.map((node, i) => {
              const Icon = getNodeIcon(node.type)
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <div className={cn(
                      "p-2 rounded-lg shadow-lg",
                      node.type === "gateway" && "bg-gradient-to-br from-cyan-600 to-teal-600",
                      node.type === "lambda" && "bg-gradient-to-br from-orange-500 to-yellow-500",
                      node.type === "database" && "bg-gradient-to-br from-blue-600 to-indigo-600",
                      node.type === "queue" && "bg-gradient-to-br from-purple-600 to-pink-600",
                      node.type === "storage" && "bg-gradient-to-br from-emerald-500 to-teal-500",
                    )}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{node.label}</span>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </GlassCard>
      </motion.div>

      {/* Services and Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AWS Services */}
        <motion.div variants={fadeInUp} className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Active Services</h2>
          <LambdaWorkflowCard
            title="user-auth-handler"
            runtime="Node.js 18.x"
            memory="256 MB"
            timeout="30s"
            invocations={15234}
            status="active"
          />
          <APIGatewayCard
            apiName="CloudLearn API"
            endpoint="https://api.cloudlearn.dev/v1"
            methods={["GET", "POST", "PUT", "DELETE"]}
            requests24h={125680}
            latency="45ms"
          />
          <DynamoDBWidget
            tableName="UserProgress"
            itemCount={45678}
            readCapacity={100}
            writeCapacity={50}
            size="2.4 GB"
          />
        </motion.div>

        {/* Terminal Logs */}
        <motion.div variants={fadeInUp}>
          <NeonBorderCard>
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">Live Logs</span>
              </div>
              <button
                onClick={() => copyToClipboard(terminalLogs.map((l) => `[${l.time}] ${l.level}: ${l.message}`).join("\n"))}
                className="p-1.5 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="p-4 font-mono text-sm space-y-2 h-80 overflow-y-auto bg-black/40">
              {terminalLogs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-2"
                >
                  <span className="text-muted-foreground">[{log.time}]</span>
                  <span className={cn(
                    "font-medium",
                    log.level === "INFO" && "text-emerald-400",
                    log.level === "WARN" && "text-yellow-400",
                    log.level === "ERROR" && "text-red-400"
                  )}>
                    {log.level}:
                  </span>
                  <span className="text-foreground">{log.message}</span>
                </motion.div>
              ))}
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-primary"
              >
                █
              </motion.div>
            </div>
          </NeonBorderCard>
        </motion.div>
      </div>

      {/* Event Bridge */}
      <motion.div variants={fadeInUp}>
        <h2 className="text-lg font-semibold text-foreground mb-4">Event Rules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <EventBridgeCard
            ruleName="course-completion"
            source="learning.events"
            targets={3}
            events24h={892}
            status="enabled"
          />
          <EventBridgeCard
            ruleName="user-activity"
            source="analytics.events"
            targets={2}
            events24h={5621}
            status="enabled"
          />
          <EventBridgeCard
            ruleName="error-alerts"
            source="monitoring.events"
            targets={1}
            events24h={45}
            status="disabled"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
