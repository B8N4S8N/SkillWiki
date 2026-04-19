"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ShoppingBag,
  Sparkles,
  Download,
  Star,
  Code,
  Terminal,
  Database,
  Globe,
  Lock,
  Palette,
  Server,
  Cloud,
  ArrowRight,
  TrendingUp,
  Zap
} from "lucide-react";

const categories = [
  { name: "Data Analysis", icon: Database, count: 234, color: "from-blue-500 to-cyan-500" },
  { name: "DevOps", icon: Server, count: 189, color: "from-green-500 to-emerald-500" },
  { name: "Integrations", icon: Cloud, count: 456, color: "from-purple-500 to-pink-500" },
  { name: "Security", icon: Lock, count: 123, color: "from-red-500 to-rose-500" },
  { name: "UI/UX", icon: Palette, count: 178, color: "from-orange-500 to-amber-500" },
  { name: "Web Scraping", icon: Globe, count: 267, color: "from-indigo-500 to-violet-500" },
];

const featuredSkills = [
  {
    name: "Salesforce Connector",
    author: "Enterprise AI Labs",
    rating: 4.9,
    downloads: 12500,
    price: "Free",
    icon: Cloud,
    badge: "Enterprise",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sentiment Analyzer",
    author: "NLP Masters",
    rating: 4.8,
    downloads: 8900,
    price: "$9/mo",
    icon: Zap,
    badge: "Popular",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "GitHub Auto-Reviewer",
    author: "DevTools Pro",
    rating: 4.7,
    downloads: 6700,
    price: "Free",
    icon: Code,
    badge: "Open Source",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Database Optimizer",
    author: "Data Wizards",
    rating: 4.9,
    downloads: 3400,
    price: "$19/mo",
    icon: Database,
    badge: "Premium",
    color: "from-purple-500 to-pink-500",
  },
];

const revenueStats = [
  { label: "Top Creator Earnings", value: "$24,500", change: "+340%" },
  { label: "Total Payouts", value: "$1.2M", change: "+125%" },
  { label: "Paid Skills", value: "450+", change: "+89%" },
];

export function MarketplaceSection() {
  return (
    <section id="marketplace" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-linear-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-linear-to-tr from-accent/10 to-transparent rounded-full blur-3xl" />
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
          <Badge variant="outline" className="mb-4 px-4 py-1 border-green-500/30 text-green-600">
            <ShoppingBag className="h-3 w-3 mr-1" />
            Coming Soon
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            The Ultimate{" "}
            <span className="bg-linear-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
              Skill Marketplace
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Monetize your expertise. Buy, sell, and trade agent skills. 
            Join thousands of creators earning from their AI innovations.
          </p>
        </motion.div>

        {/* Revenue stats */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          {revenueStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-card border border-border/50 text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-3xl sm:text-4xl font-bold mb-1">{stat.value}</p>
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <div className="flex items-center justify-center gap-1 text-green-500 text-sm font-medium">
                <TrendingUp className="h-4 w-4" />
                {stat.change} this month
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full border-border/50">
              <CardHeader className="pb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Terminal className="h-5 w-5 text-primary" />
                  Categories
                </h3>
                <p className="text-sm text-muted-foreground">Browse by skill type</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors cursor-pointer group"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${category.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                        <category.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{category.name}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Featured skills */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full border-border/50">
              <CardHeader className="pb-4 flex flex-row items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-yellow-500" />
                    Featured Skills
                  </h3>
                  <p className="text-sm text-muted-foreground">Top-rated this week</p>
                </div>
                <Button variant="ghost" size="sm" className="gap-1">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {featuredSkills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ y: -3, transition: { duration: 0.2 } }}
                      className="p-4 rounded-xl border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all cursor-pointer group bg-card"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${skill.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                          <skill.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold truncate">{skill.name}</h4>
                            <Badge
                              variant={skill.badge === "Premium" ? "default" : "outline"}
                              className="text-xs shrink-0"
                            >
                              {skill.badge}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">by {skill.author}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-medium">{skill.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Download className="h-4 w-4" />
                            <span>{skill.downloads.toLocaleString()}</span>
                          </div>
                        </div>
                        <span className={`font-semibold ${skill.price === "Free" ? "text-green-500" : ""}`}>
                          {skill.price}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-linear-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 border border-green-500/20">
            <div className="text-center sm:text-left">
              <p className="font-semibold text-lg">Ready to start earning?</p>
              <p className="text-sm text-muted-foreground">Join the creator program and get early access</p>
            </div>
            <Button size="lg" className="gap-2 whitespace-nowrap">
              <ShoppingBag className="h-5 w-5" />
              Join Waitlist
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
