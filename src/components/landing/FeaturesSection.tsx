"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Share2, 
  Download, 
  Map,
  Star,
  GitBranch,
  Sparkles,
  Zap,
  Shield,
  Globe,
  Terminal,
  Layers,
  Workflow
} from "lucide-react";

const features = [
  {
    icon: Share2,
    title: "Skill Marketplace",
    description: "Upload and monetize your agent skills. Set your own prices or share freely with the community.",
    badge: "New",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Download,
    title: "One-Click Deploy",
    description: "Deploy skills instantly to VMs with zero configuration. Support for AWS, GCP, Azure, and more.",
    badge: null,
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Map,
    title: "Visual Mind Map",
    description: "Explore skill relationships through an interactive knowledge graph powered by AI.",
    badge: "Popular",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Zap,
    title: "AI-Powered Tags",
    description: "Automatic categorization and tagging powered by Gemini Flash. Find exactly what you need.",
    badge: null,
    gradient: "from-yellow-500/20 to-orange-500/20",
  },
  {
    icon: Terminal,
    title: "Conversational Builder",
    description: "Build agents by simply chatting. Our AI understands your needs and assembles the perfect skill stack.",
    badge: "Beta",
    gradient: "from-red-500/20 to-rose-500/20",
  },
  {
    icon: Layers,
    title: "Skill Stacking",
    description: "Combine multiple skills into powerful agent workflows. Mix, match, and customize.",
    badge: null,
    gradient: "from-indigo-500/20 to-violet-500/20",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant with end-to-end encryption. Your agents and data stay protected.",
    badge: null,
    gradient: "from-teal-500/20 to-cyan-500/20",
  },
  {
    icon: Globe,
    title: "Global CDN",
    description: "Lightning-fast skill delivery from 200+ edge locations worldwide. Instant access, everywhere.",
    badge: null,
    gradient: "from-fuchsia-500/20 to-purple-500/20",
  },
  {
    icon: Workflow,
    title: "Version Control",
    description: "Git-based versioning for all skills. Track changes, fork, and collaborate seamlessly.",
    badge: null,
    gradient: "from-slate-500/20 to-zinc-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div 
          className="text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1">
            <Sparkles className="h-3 w-3 mr-1" />
            Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Everything You Need to{" "}
            <span className="bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Ship Faster
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A complete platform for building, sharing, and deploying AI agents. 
            From ideation to production, we have got you covered.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group h-full overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <CardHeader className="pb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <feature.icon className="h-7 w-7 text-foreground relative z-10" />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    {feature.badge && (
                      <Badge 
                        variant={feature.badge === "New" ? "default" : feature.badge === "Beta" ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {feature.badge}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 bg-linear-to-br ${feature.gradient} opacity-10`} />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-muted-foreground mb-4">
            And that is just the beginning. New features drop weekly.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="text-muted-foreground">4.9/5 rating</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Open source</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              <span className="text-muted-foreground">Free forever</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
