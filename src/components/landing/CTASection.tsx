"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  ArrowRight, 
  Zap,
  Rocket,
  Code,
  Check,
  ArrowUpRight,
  ExternalLink
} from "lucide-react";

const benefits = [
  "Free forever tier",
  "No credit card required",
  "Open source",
  "Community support",
];

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(var(--primary-rgb), 0.15) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(var(--accent-rgb), 0.1) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(var(--primary-rgb), 1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(var(--primary-rgb), 1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <Card className="relative overflow-hidden border-border/50">
            {/* Card background gradient */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5" />
            
            <CardContent className="relative p-8 sm:p-12 text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Badge 
                  variant="outline" 
                  className="mb-6 px-4 py-1.5 text-sm border-primary/30"
                >
                  <Zap className="h-3.5 w-3.5 mr-1.5 text-yellow-500" />
                  Start Building Today
                </Badge>
              </motion.div>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
              >
                Ready to Ship Your{" "}
                <span className="bg-linear-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent">
                  First Agent?
                </span>
              </motion.h2>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                Join thousands of developers who are already building the future with AI. 
                No setup required. No credit card needed.
              </motion.p>

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="flex flex-wrap items-center justify-center gap-4 mb-10"
              >
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground"
                  >
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-500" />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link href="/skills">
                  <Button 
                    size="lg" 
                    className="gap-2 px-8 py-6 text-lg group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Rocket className="h-5 w-5 group-hover:animate-bounce" />
                      Get Started Free
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    />
                  </Button>
                </Link>
                
                <Link href="https://github.com" target="_blank">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="gap-2 px-8 py-6 text-lg group"
                  >
                    <Code className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                    View on GitHub
                    <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </Link>
              </motion.div>

              {/* Bottom note */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="mt-8 text-sm text-muted-foreground"
              >
                Used by teams at{" "}
                <span className="font-medium text-foreground">Vercel</span>,{" "}
                <span className="font-medium text-foreground">Stripe</span>,{" "}
                <span className="font-medium text-foreground">Shopify</span>, and{" "}
                <span className="font-medium text-foreground">1,000+</span> more companies
              </motion.p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

// Simple Card component for this section
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border bg-card text-card-foreground shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
