"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ParticleBackground } from "@/components/particle-background"
import { GlassCard } from "@/components/glass-card"
import {
  Zap,
  Cloud,
  Code2,
  Brain,
  Trophy,
  ArrowRight,
  Play,
  Check,
  Star,
  Users,
  BookOpen,
  Sparkles,
  Server,
  Database,
  GitBranch
} from "lucide-react"

const features = [
  {
    icon: Cloud,
    title: "Cloud-Native Learning",
    description: "Master AWS, GCP, and Azure with hands-on labs and real-world projects",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Brain,
    title: "AI-Powered Interview Prep",
    description: "Practice with our AI coach and ace your cloud engineering interviews",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code2,
    title: "Interactive Coding Labs",
    description: "Write and deploy code in real cloud environments with instant feedback",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Trophy,
    title: "Certification Paths",
    description: "Structured learning paths aligned with AWS, GCP, and Azure certifications",
    color: "from-emerald-500 to-teal-500",
  },
]

const stats = [
  { value: "50K+", label: "Active Learners" },
  { value: "200+", label: "Cloud Courses" },
  { value: "95%", label: "Completion Rate" },
  { value: "4.9", label: "Average Rating" },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Senior Cloud Architect",
    company: "Netflix",
    quote: "CloudLearn helped me pass my AWS Solutions Architect Professional exam on the first try!",
    avatar: "SC",
  },
  {
    name: "Michael Torres",
    role: "DevOps Engineer",
    company: "Spotify",
    quote: "The hands-on labs are incredible. I learned more here than months of reading documentation.",
    avatar: "MT",
  },
  {
    name: "Emily Rodriguez",
    role: "Cloud Security Engineer",
    company: "Stripe",
    quote: "The AI interview prep feature gave me the confidence I needed to ace my technical interviews.",
    avatar: "ER",
  },
]

const awsServices = [
  { name: "Lambda", icon: Zap },
  { name: "EC2", icon: Server },
  { name: "DynamoDB", icon: Database },
  { name: "EventBridge", icon: GitBranch },
]

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      
      {/* Gradient orbs */}
      <div className="fixed top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">CloudLearn</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
                Testimonials
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <button className="px-4 py-2 text-foreground hover:text-primary transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium"
                >
                  Get Started
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">New: AI-Powered Interview Prep</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight text-balance"
          >
            Master Cloud Engineering
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-chart-2">
              The Modern Way
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto text-pretty"
          >
            Build real-world cloud skills with hands-on labs, AI-powered interview prep,
            and structured certification paths. Join 50,000+ engineers leveling up their careers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg shadow-lg shadow-primary/30"
              >
                Start Learning Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <button className="flex items-center gap-2 px-8 py-4 rounded-xl border border-border/50 text-foreground hover:bg-secondary/50 transition-colors">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </motion.div>

          {/* AWS Services Floating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex items-center justify-center gap-4 flex-wrap"
          >
            {awsServices.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/30 border border-border/50"
              >
                <service.icon className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">{service.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  {stat.value}
                </p>
                <p className="mt-2 text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Everything You Need to
              <span className="text-primary"> Excel</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and resources you need
              to become a world-class cloud engineer.
            </p>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {features.map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp}>
                <GlassCard className="p-6 h-full">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Loved by <span className="text-primary">Engineers</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              See what our learners have to say about their experience
            </p>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.name} variants={fadeInUp}>
                <GlassCard className="p-6 h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6">{`"${testimonial.quote}"`}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-sm font-bold text-primary-foreground">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Start Your Cloud Journey?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of engineers who have accelerated their careers with CloudLearn.
                Start for free today.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {[
                  "No credit card required",
                  "14-day free trial",
                  "Cancel anytime",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-muted-foreground">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">CloudLearn</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2024 CloudLearn. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
