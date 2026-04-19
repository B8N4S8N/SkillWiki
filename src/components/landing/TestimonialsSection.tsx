"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Quote,
  Star,
  Sparkles,
  Building2,
  Code,
  Zap,
  Rocket
} from "lucide-react";

const testimonials = [
  {
    quote: "Skillwiki transformed how our team builds AI workflows. We went from prototype to production in 2 days instead of 2 weeks.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechCorp",
    rating: 5,
    avatar: "SC",
    icon: Building2,
    highlight: "2 days vs 2 weeks",
  },
  {
    quote: "The conversational agent builder is pure magic. I described what I needed over coffee, and by the time I finished sipping, my agent was deployed.",
    author: "Marcus Johnson",
    role: "Lead Developer",
    company: "StartupXYZ",
    rating: 5,
    avatar: "MJ",
    icon: Code,
    highlight: "pure magic",
  },
  {
    quote: "We have reduced our DevOps overhead by 60% using community skills. The marketplace quality is outstanding.",
    author: "Elena Rodriguez",
    role: "CTO",
    company: "DataFlow Inc",
    rating: 5,
    avatar: "ER",
    icon: Zap,
    highlight: "60% reduction",
  },
  {
    quote: "Finally, a platform that understands developers. The gamification actually makes building agents addictive in the best way.",
    author: "Alex Kim",
    role: "Full Stack Developer",
    company: "Freelance",
    rating: 5,
    avatar: "AK",
    icon: Sparkles,
    highlight: "addictive",
  },
  {
    quote: "Our agency deployed 47 custom agents for clients last month. The one-click VM deployment is a game-changer.",
    author: "Jordan Lee",
    role: "Founder",
    company: "AI Agency Pro",
    rating: 5,
    avatar: "JL",
    icon: Rocket,
    highlight: "47 agents",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
    },
  },
};

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-linear-to-r from-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-linear-to-l from-accent/5 to-transparent rounded-full blur-3xl" />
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
          <Badge variant="outline" className="mb-4 px-4 py-1 border-yellow-500/30">
            <Star className="h-3 w-3 mr-1 text-yellow-500 fill-yellow-500" />
            Testimonials
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Loved by{" "}
            <span className="bg-linear-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Builders
            </span>
            {" "}Worldwide
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Join thousands of developers, teams, and agencies who have revolutionized 
            their AI development workflow.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Quote icon */}
                  <div className="mb-4">
                    <Quote className="h-8 w-8 text-primary/20 group-hover:text-primary/30 transition-colors" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  {/* Quote text with highlight */}
                  <p className="text-foreground leading-relaxed mb-6 flex-1">
                    {testimonial.quote.split(testimonial.highlight).map((part, i, arr) => (
                      <span key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className="bg-linear-to-r from-yellow-200/50 to-orange-200/50 dark:from-yellow-900/30 dark:to-orange-900/30 px-1 rounded font-medium">
                            {testimonial.highlight}
                          </span>
                        )}
                      </span>
                    ))}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                    <Avatar className="w-10 h-10 border-2 border-primary/10">
                      <AvatarFallback className="bg-linear-to-br from-primary/20 to-primary/5 text-primary text-sm font-semibold">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                    <testimonial.icon className="h-5 w-5 text-muted-foreground/50" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust bar */}
        <motion.div 
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className="w-8 h-8 rounded-full bg-linear-to-br from-primary/20 to-primary/5 border-2 border-background flex items-center justify-center text-xs font-medium"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <span className="text-sm">+12,000 builders</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">4.9/5 average rating</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm">Featured on Product Hunt</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
