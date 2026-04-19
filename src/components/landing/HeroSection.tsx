"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Bot,
  Play,
  ChevronRight,
  Rocket
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <Link href="#features">
              <Badge 
                variant="secondary" 
                className="px-4 py-2 text-sm font-medium cursor-pointer hover:bg-accent transition-colors group"
              >
                <Sparkles className="h-4 w-4 mr-2 text-primary group-hover:rotate-12 transition-transform" />
                <span>The Wiki for AI Agent Skills</span>
                <ChevronRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Badge>
            </Link>
          </motion.div>

          {/* Main headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6 leading-tight"
          >
            Build & Deploy{" "}
            <span className="relative inline-block">
              <span className="bg-linear-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                AI Agents
              </span>
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <motion.path
                  d="M0 4 Q50 0, 100 4 T200 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  className="text-primary/50"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                />
              </motion.svg>
            </span>
            <br />
            <span className="text-muted-foreground">in Minutes</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            The ultimate platform for discovering, sharing, and deploying 
            <span className="text-foreground font-medium"> Cursor</span>, 
            <span className="text-foreground font-medium"> Claude</span>, and 
            <span className="text-foreground font-medium"> Custom AI</span> agent skills. 
            One-click deployment to VMs. Zero config required.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link href="/skills">
              <Button 
                size="lg" 
                className="gap-2 px-8 py-6 text-lg group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Rocket className="h-5 w-5 group-hover:animate-bounce" />
                  Start Building Free
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
              </Button>
            </Link>
            <Link href="#demo">
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 px-8 py-6 text-lg group"
              >
                <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span>Free Forever</span>
            </div>
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-blue-500" />
              <span>Open Source</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-500" />
              <span>Community-Driven</span>
            </div>
          </motion.div>

          {/* Floating elements decoration */}
          <motion.div
            className="absolute top-20 left-10 hidden lg:block"
            variants={floatingVariants}
            animate="animate"
          >
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-primary/20 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center shadow-lg">
              <Bot className="h-8 w-8 text-primary/60" />
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-40 right-10 hidden lg:block"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-accent/20 to-accent/5 backdrop-blur-sm border border-accent/10 flex items-center justify-center shadow-lg">
              <Zap className="h-10 w-10 text-accent/60" />
            </div>
          </motion.div>

          <motion.div
            className="absolute top-40 right-20 hidden lg:block"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          >
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary/15 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center shadow-md">
              <Sparkles className="h-6 w-6 text-primary/50" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}
