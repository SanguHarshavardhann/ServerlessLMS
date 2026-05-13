"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { GlassCard } from "@/components/glass-card"
import { cn } from "@/lib/utils"
import {
  User,
  Bell,
  Lock,
  CreditCard,
  Palette,
  Globe,
  Shield,
  Key,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Monitor,
  Check,
  Camera
} from "lucide-react"

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Globe },
]

const notificationSettings = [
  { id: "email_courses", label: "Course updates", description: "Get notified about course updates and new content", enabled: true },
  { id: "email_promo", label: "Promotional emails", description: "Receive offers and promotional content", enabled: false },
  { id: "push_progress", label: "Progress reminders", description: "Daily reminders to continue learning", enabled: true },
  { id: "push_achievements", label: "Achievement alerts", description: "Get notified when you earn achievements", enabled: true },
]

const integrations = [
  { name: "GitHub", connected: true, icon: "github" },
  { name: "AWS", connected: true, icon: "aws" },
  { name: "Slack", connected: false, icon: "slack" },
  { name: "Discord", connected: false, icon: "discord" },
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

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")
  const [notifications, setNotifications] = useState(notificationSettings)
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark")

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    )
  }

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary-foreground">JD</span>
                </div>
                <button className="absolute bottom-0 right-0 p-2 rounded-full bg-secondary border border-border hover:bg-secondary/80 transition-colors">
                  <Camera className="w-4 h-4 text-foreground" />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">John Doe</h3>
                <p className="text-muted-foreground">Cloud Engineer</p>
                <p className="text-sm text-primary mt-1">Premium Member</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                <input
                  type="text"
                  defaultValue="John"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                <input
                  type="text"
                  defaultValue="Doe"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="john@cloudlearn.dev"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Job Title</label>
                <input
                  type="text"
                  defaultValue="Cloud Engineer"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
                <textarea
                  rows={3}
                  defaultValue="Passionate cloud engineer focused on AWS and DevOps practices."
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 text-foreground focus:outline-none focus:border-primary/50 resize-none"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium"
            >
              Save Changes
            </motion.button>
          </div>
        )

      case "notifications":
        return (
          <div className="space-y-4">
            {notifications.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50"
              >
                <div>
                  <h4 className="font-medium text-foreground">{setting.label}</h4>
                  <p className="text-sm text-muted-foreground">{setting.description}</p>
                </div>
                <button
                  onClick={() => toggleNotification(setting.id)}
                  className={cn(
                    "relative w-12 h-6 rounded-full transition-colors",
                    setting.enabled ? "bg-primary" : "bg-secondary"
                  )}
                >
                  <motion.div
                    animate={{ x: setting.enabled ? 24 : 2 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  />
                </button>
              </div>
            ))}
          </div>
        )

      case "security":
        return (
          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-primary" />
                  <div>
                    <h4 className="font-medium text-foreground">Password</h4>
                    <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors">
                  Change
                </button>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h4 className="font-medium text-foreground">Two-Factor Authentication</h4>
                    <p className="text-sm text-emerald-400">Enabled</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors">
                  Configure
                </button>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-yellow-500" />
                  <div>
                    <h4 className="font-medium text-foreground">API Keys</h4>
                    <p className="text-sm text-muted-foreground">2 active keys</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors">
                  Manage
                </button>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5 text-red-400" />
                  <div>
                    <h4 className="font-medium text-foreground">Sign out everywhere</h4>
                    <p className="text-sm text-muted-foreground">Sign out of all other sessions</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                  Sign Out All
                </button>
              </div>
            </div>
          </div>
        )

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-foreground mb-4">Theme</h4>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "light", label: "Light", icon: Sun },
                  { id: "system", label: "System", icon: Monitor },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setTheme(option.id as typeof theme)}
                    className={cn(
                      "p-4 rounded-lg border text-center transition-all",
                      theme === option.id
                        ? "bg-primary/10 border-primary/50 text-primary"
                        : "bg-secondary/30 border-border/50 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <option.icon className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-sm font-medium">{option.label}</span>
                    {theme === option.id && (
                      <Check className="w-4 h-4 mx-auto mt-2 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-4">Accent Color</h4>
              <div className="flex gap-3">
                {[
                  "bg-cyan-500",
                  "bg-blue-500",
                  "bg-purple-500",
                  "bg-pink-500",
                  "bg-orange-500",
                  "bg-emerald-500",
                ].map((color, i) => (
                  <button
                    key={i}
                    className={cn(
                      "w-10 h-10 rounded-full transition-transform hover:scale-110",
                      color,
                      i === 0 && "ring-2 ring-white ring-offset-2 ring-offset-background"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case "integrations":
        return (
          <div className="space-y-4">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Globe className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{integration.name}</h4>
                    <p className={cn(
                      "text-sm",
                      integration.connected ? "text-emerald-400" : "text-muted-foreground"
                    )}>
                      {integration.connected ? "Connected" : "Not connected"}
                    </p>
                  </div>
                </div>
                <button className={cn(
                  "px-4 py-2 rounded-lg transition-colors",
                  integration.connected
                    ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}>
                  {integration.connected ? "Disconnect" : "Connect"}
                </button>
              </div>
            ))}
          </div>
        )

      default:
        return (
          <div className="text-center py-12 text-muted-foreground">
            <p>Select a section from the sidebar</p>
          </div>
        )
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
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div variants={fadeInUp} className="lg:col-span-1">
          <GlassCard className="p-2">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left",
                  activeSection === section.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                <section.icon className="w-5 h-5" />
                <span className="font-medium">{section.label}</span>
                {activeSection === section.id && (
                  <ChevronRight className="w-4 h-4 ml-auto" />
                )}
              </button>
            ))}
          </GlassCard>
        </motion.div>

        {/* Content */}
        <motion.div variants={fadeInUp} className="lg:col-span-3">
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6 capitalize">
              {activeSection}
            </h2>
            {renderSection()}
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  )
}
