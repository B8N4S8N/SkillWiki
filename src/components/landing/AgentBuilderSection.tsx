"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Bot,
  MessageSquare,
  Cpu,
  Plug,
  FileCode,
  Server,
  ArrowRight,
  Sparkles,
  Check,
  Zap,
  Wand2
} from "lucide-react";
import { useState } from "react";

const conversation = [
  { type: "user", message: "I need an agent that can analyze sales data and send weekly reports to my team" },
  { type: "ai", message: "Great! I will build you a Sales Analytics Agent. Let me gather the right skills...", skills: ["Data Analysis", "Chart Generation", "Email Integration"] },
  { type: "ai", message: "I have assembled 5 compatible skills. Would you like me to add Slack notifications too?", skills: [] },
  { type: "user", message: "Yes, and can it also compare data with last quarter?" },
  { type: "ai", message: "Perfect! Adding historical comparison. Your agent is ready to deploy 🚀", skills: ["Historical Analysis", "Slack Bot"] },
];

const features = [
  { icon: MessageSquare, title: "Natural Language", description: "Describe what you need in plain English" },
  { icon: Wand2, title: "Auto-Assembly", description: "AI picks the perfect skill combination" },
  { icon: Zap, title: "One-Click Deploy", description: "Launch to cloud VMs instantly" },
];

export function AgentBuilderSection() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <section id="builder" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-linear-to-r from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-linear-to-l from-accent/10 to-transparent rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div 
          className="text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-primary/30">
            <Sparkles className="h-3 w-3 mr-1" />
            AI Agent Builder
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Build Agents by Just{" "}
            <span className="bg-linear-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent">
              Chatting
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            No code. No config. Just describe what you want, and our AI assembles 
            the perfect agent from thousands of community skills.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Demo conversation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden border-border/50 shadow-2xl shadow-primary/5">
              <CardContent className="p-0">
                {/* Chat header */}
                <div className="bg-linear-to-r from-primary to-primary/80 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Agent Architect</p>
                    <p className="text-xs text-white/70">AI-powered builder</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-white/70">Online</span>
                  </div>
                </div>

                {/* Chat messages */}
                <div className="p-4 space-y-4 bg-muted/30 min-h-[400px]">
                  {conversation.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] ${
                        msg.type === "user" 
                          ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm" 
                          : "bg-card border border-border/50 rounded-2xl rounded-tl-sm"
                      } p-3`}>
                        <p className="text-sm">{msg.message}</p>
                        
                        {msg.skills && msg.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {msg.skills.map((skill, skillIndex) => (
                              <motion.span
                                key={skillIndex}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + skillIndex * 0.1 }}
                                className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary-foreground"
                              >
                                +{skill}
                              </motion.span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  <motion.div 
                    className="flex justify-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                  >
                    <div className="bg-card border border-border/50 rounded-2xl rounded-tl-sm p-3 flex items-center gap-1">
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-muted-foreground"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      />
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-muted-foreground"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                      />
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-muted-foreground"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Input area */}
                <div className="p-4 border-t border-border/50 bg-card">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-10 rounded-full bg-muted flex items-center px-4 text-sm text-muted-foreground">
                      Describe your agent...
                    </div>
                    <Button size="icon" className="rounded-full w-10 h-10">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right: Features & how it works */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Steps */}
            <div className="space-y-6">
              {[
                { step: 1, title: "Describe Your Need", desc: "Tell us what you want your agent to do. Be as specific or vague as you like.", icon: MessageSquare },
                { step: 2, title: "AI Analyzes & Assembles", desc: "Our AI scans thousands of skills to find the perfect combination for your use case.", icon: Cpu },
                { step: 3, title: "Review & Customize", desc: "See the assembled agent, tweak parameters, and add or remove skills as needed.", icon: FileCode },
                { step: 4, title: "Deploy Anywhere", desc: "One-click deploy to AWS, GCP, Azure, or self-host on your own infrastructure.", icon: Server },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg font-bold text-primary">{item.step}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                      {item.title}
                      {index === 0 && <Badge variant="outline" className="text-xs">Start here</Badge>}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Feature pills */}
            <div className="grid grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-xl bg-muted/50 border border-border/50 text-center"
                >
                  <feature.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="font-medium text-sm">{feature.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="gap-2">
                <Bot className="h-5 w-5" />
                Try the Builder
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Plug className="h-5 w-5" />
                Browse Skills
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div 
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            "No credit card required",
            "Free tier includes 3 agents",
            "Deploy in under 60 seconds",
            "99.9% uptime guarantee",
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
