"use client"

import { motion } from "framer-motion"
import { 
  Cloud, 
  Database, 
  Server, 
  Zap, 
  Activity,
  Box,
  GitBranch,
  Layers
} from "lucide-react"
import { cn } from "@/lib/utils"

interface LambdaCardProps {
  title: string
  runtime: string
  memory: string
  timeout: string
  invocations: number
  status: "active" | "idle" | "error"
  className?: string
}

export function LambdaWorkflowCard({
  title,
  runtime,
  memory,
  timeout,
  invocations,
  status,
  className,
}: LambdaCardProps) {
  const statusColors = {
    active: "bg-emerald-500",
    idle: "bg-yellow-500",
    error: "bg-red-500",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        "glass-card rounded-xl p-5 cursor-pointer",
        "border border-border/50 hover:border-primary/50",
        "transition-all duration-300",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/30">
            <Zap className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">{runtime}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full animate-pulse", statusColors[status])} />
          <span className="text-xs text-muted-foreground capitalize">{status}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-2 rounded-lg bg-secondary/30">
          <p className="text-xs text-muted-foreground">Memory</p>
          <p className="text-sm font-mono text-primary">{memory}</p>
        </div>
        <div className="p-2 rounded-lg bg-secondary/30">
          <p className="text-xs text-muted-foreground">Timeout</p>
          <p className="text-sm font-mono text-primary">{timeout}</p>
        </div>
        <div className="p-2 rounded-lg bg-secondary/30">
          <p className="text-xs text-muted-foreground">Invocations</p>
          <p className="text-sm font-mono text-primary">{invocations.toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  )
}

interface DynamoDBWidgetProps {
  tableName: string
  itemCount: number
  readCapacity: number
  writeCapacity: number
  size: string
  className?: string
}

export function DynamoDBWidget({
  tableName,
  itemCount,
  readCapacity,
  writeCapacity,
  size,
  className,
}: DynamoDBWidgetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "glass-card rounded-xl p-5",
        "border border-border/50 hover:border-accent/50",
        "transition-all duration-300",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/30">
          <Database className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{tableName}</h3>
          <p className="text-xs text-muted-foreground">DynamoDB Table</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Items</span>
          <span className="font-mono text-sm text-foreground">{itemCount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Size</span>
          <span className="font-mono text-sm text-foreground">{size}</span>
        </div>
        <div className="pt-2 border-t border-border/50">
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Read</p>
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span className="font-mono text-sm text-emerald-400">{readCapacity} RCU</span>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Write</p>
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-cyan-400" />
                <span className="font-mono text-sm text-cyan-400">{writeCapacity} WCU</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

interface EventBridgeCardProps {
  ruleName: string
  source: string
  targets: number
  events24h: number
  status: "enabled" | "disabled"
  className?: string
}

export function EventBridgeCard({
  ruleName,
  source,
  targets,
  events24h,
  status,
  className,
}: EventBridgeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "glass-card rounded-xl p-5",
        "border border-border/50 hover:border-chart-3/50",
        "transition-all duration-300",
        className
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30">
            <GitBranch className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{ruleName}</h3>
            <p className="text-xs text-muted-foreground">{source}</p>
          </div>
        </div>
        <span className={cn(
          "px-2 py-1 rounded-full text-xs font-medium",
          status === "enabled" 
            ? "bg-emerald-500/20 text-emerald-400" 
            : "bg-secondary text-muted-foreground"
        )}>
          {status}
        </span>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 p-3 rounded-lg bg-secondary/30 text-center">
          <p className="text-xs text-muted-foreground">Targets</p>
          <p className="text-lg font-mono text-foreground">{targets}</p>
        </div>
        <div className="flex-1 p-3 rounded-lg bg-secondary/30 text-center">
          <p className="text-xs text-muted-foreground">Events (24h)</p>
          <p className="text-lg font-mono text-foreground">{events24h.toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  )
}

interface APIGatewayCardProps {
  apiName: string
  endpoint: string
  methods: string[]
  requests24h: number
  latency: string
  className?: string
}

export function APIGatewayCard({
  apiName,
  endpoint,
  methods,
  requests24h,
  latency,
  className,
}: APIGatewayCardProps) {
  const methodColors: Record<string, string> = {
    GET: "bg-emerald-500/20 text-emerald-400",
    POST: "bg-blue-500/20 text-blue-400",
    PUT: "bg-yellow-500/20 text-yellow-400",
    DELETE: "bg-red-500/20 text-red-400",
    PATCH: "bg-purple-500/20 text-purple-400",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "glass-card rounded-xl p-5",
        "border border-border/50 hover:border-primary/50",
        "transition-all duration-300",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 rounded-lg bg-gradient-to-br from-cyan-600/20 to-teal-600/20 border border-cyan-500/30">
          <Server className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">{apiName}</h3>
          <p className="text-xs text-muted-foreground truncate font-mono">{endpoint}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {methods.map((method) => (
          <span
            key={method}
            className={cn(
              "px-2 py-0.5 rounded text-xs font-mono",
              methodColors[method] || "bg-secondary text-muted-foreground"
            )}
          >
            {method}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pt-3 border-t border-border/50">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Requests (24h)</p>
          <p className="font-mono text-sm text-foreground">{requests24h.toLocaleString()}</p>
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Avg Latency</p>
          <p className="font-mono text-sm text-foreground">{latency}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function CloudServiceIcon({ service }: { service: string }) {
  const icons: Record<string, React.ReactNode> = {
    lambda: <Zap className="w-5 h-5" />,
    dynamodb: <Database className="w-5 h-5" />,
    s3: <Box className="w-5 h-5" />,
    ec2: <Server className="w-5 h-5" />,
    cloudformation: <Layers className="w-5 h-5" />,
    eventbridge: <GitBranch className="w-5 h-5" />,
    default: <Cloud className="w-5 h-5" />,
  }

  return icons[service.toLowerCase()] || icons.default
}
