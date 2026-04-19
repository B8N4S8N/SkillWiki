"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Target, 
  Flame, 
  Star,
  Zap,
  Crown,
  Medal,
  Gamepad2,
  ArrowUpRight
} from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    name: "Skill Pioneer",
    description: "Share your first skill",
    color: "from-yellow-500 to-amber-500",
    unlocked: true,
  },
  {
    icon: Target,
    name: "Precision Strike",
    description: "Deploy 10 agents with 100% uptime",
    color: "from-green-500 to-emerald-500",
    unlocked: true,
  },
  {
    icon: Flame,
    name: "On Fire",
    description: "Maintain a 7-day streak",
    color: "from-orange-500 to-red-500",
    unlocked: false,
    progress: 5,
    total: 7,
  },
  {
    icon: Crown,
    name: "Community Leader",
    description: "Reach 1,000 skill downloads",
    color: "from-purple-500 to-pink-500",
    unlocked: false,
    progress: 423,
    total: 1000,
  },
  {
    icon: Medal,
    name: "Master Builder",
    description: "Create 50 unique agent workflows",
    color: "from-blue-500 to-cyan-500",
    unlocked: false,
    progress: 12,
    total: 50,
  },
  {
    icon: Zap,
    name: "Speed Demon",
    description: "Deploy an agent in under 30 seconds",
    color: "from-violet-500 to-purple-500",
    unlocked: true,
  },
];

const leaderboard = [
  { rank: 1, name: "Alex Chen", points: 12500, badge: "🏆", change: "+12%" },
  { rank: 2, name: "Sarah Kim", points: 11200, badge: "🥈", change: "+8%" },
  { rank: 3, name: "Jordan Lee", points: 10800, badge: "🥉", change: "+15%" },
  { rank: 4, name: "You", points: 8400, badge: "⭐", change: "+24%", isUser: true },
  { rank: 5, name: "Morgan Patel", points: 7200, badge: "🎯", change: "+5%" },
];

export function GamificationSection() {
  return (
    <section id="gamification" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-linear-to-br from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-linear-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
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
          <Badge variant="outline" className="mb-4 px-4 py-1 border-yellow-500/30 text-yellow-600">
            <Gamepad2 className="h-3 w-3 mr-1" />
            Gamification
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Building Agents Should Be{" "}
            <span className="bg-linear-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Fun
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Turn your AI development journey into an epic adventure. Earn badges, 
            climb leaderboards, and unlock exclusive rewards as you build.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full overflow-hidden border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Achievements</h3>
                    <p className="text-muted-foreground text-sm">Unlock rewards as you build</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-xl border transition-all duration-300 ${
                        achievement.unlocked 
                          ? "bg-linear-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30" 
                          : "bg-muted/50 border-border/50 opacity-75"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${achievement.color} flex items-center justify-center shrink-0 ${
                          !achievement.unlocked && "grayscale opacity-50"
                        }`}>
                          <achievement.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{achievement.name}</h4>
                          <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          
                          {achievement.progress !== undefined && (
                            <div className="mt-2">
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">{achievement.progress}/{achievement.total}</span>
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-linear-to-r from-primary to-primary/50 rounded-full"
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, delay: 0.5 }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full overflow-hidden border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Leaderboard</h3>
                      <p className="text-muted-foreground text-sm">Top builders this month</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <Flame className="h-3 w-3 mr-1 text-orange-500" />
                    Weekly Reset
                  </Badge>
                </div>

                <div className="space-y-3">
                  {leaderboard.map((user, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                        user.isUser
                          ? "bg-linear-to-r from-primary/10 to-primary/5 border border-primary/30"
                          : "bg-muted/30 hover:bg-muted/50"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        user.rank === 1 ? "bg-yellow-500/20 text-yellow-600" :
                        user.rank === 2 ? "bg-slate-400/20 text-slate-600" :
                        user.rank === 3 ? "bg-orange-700/20 text-orange-700" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {user.rank}
                      </div>
                      
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center text-lg">
                          {user.badge}
                        </div>
                        <div>
                          <p className={`font-semibold ${user.isUser ? "text-primary" : ""}`}>
                            {user.name}
                            {user.isUser && <span className="ml-2 text-xs text-muted-foreground">(You)</span>}
                          </p>
                          <p className="text-sm text-muted-foreground">{user.points.toLocaleString()} XP</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-green-500">{user.change}</span>
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-6 p-4 rounded-xl bg-linear-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-orange-500 flex items-center justify-center animate-pulse">
                      <Star className="h-5 w-5 text-white fill-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Next Reward Unlocks at 10,000 XP</p>
                      <p className="text-xs text-muted-foreground">Keep building to earn exclusive badges!</p>
                    </div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Fun stats */}
        <motion.div 
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {[
            { label: "Total XP Earned", value: "2.4M+", icon: Zap },
            { label: "Achievements Unlocked", value: "15,420", icon: Trophy },
            { label: "Active Streaks", value: "3,892", icon: Flame },
            { label: "Rewards Claimed", value: "8,921", icon: Crown },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -3 }}
              className="p-4 rounded-xl bg-card border border-border/50 text-center"
            >
              <stat.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
