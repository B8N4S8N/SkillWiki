"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Download, Package } from "lucide-react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  delay: number;
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatItem({ value, suffix, label, icon, delay }: StatItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative p-8 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
          <AnimatedCounter value={value} suffix={suffix} />
        </div>
        <div className="text-muted-foreground font-medium">{label}</div>
        
        {/* Hover indicator */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300"
        />
      </div>
    </motion.div>
  );
}

const stats = [
  { value: 2500, suffix: "+", label: "Skills Shared", icon: <Package className="h-6 w-6" />, delay: 0 },
  { value: 12000, suffix: "+", label: "Active Builders", icon: <Users className="h-6 w-6" />, delay: 0.1 },
  { value: 50000, suffix: "+", label: "Deployments", icon: <Download className="h-6 w-6" />, delay: 0.2 },
  { value: 99, suffix: "%", label: "Uptime SLA", icon: <TrendingUp className="h-6 w-6" />, delay: 0.3 },
];

export function StatsSection() {
  return (
    <section className="py-16 border-y bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/5 to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
