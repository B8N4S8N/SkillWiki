import { Header } from "@/components/layout/Header";
import { AnimatedBackground } from "@/components/landing/AnimatedBackground";
import { HeroSection } from "@/components/landing/HeroSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { GamificationSection } from "@/components/landing/GamificationSection";
import { AgentBuilderSection } from "@/components/landing/AgentBuilderSection";
import { MarketplaceSection } from "@/components/landing/MarketplaceSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      
      <main className="flex-1 relative">
        {/* Animated background for hero */}
        <div className="absolute inset-0 -z-10">
          <AnimatedBackground />
        </div>
        
        {/* Hero Section */}
        <HeroSection />
        
        {/* Stats Section */}
        <StatsSection />
        
        {/* Features Section */}
        <FeaturesSection />
        
        {/* Gamification Section */}
        <GamificationSection />
        
        {/* Agent Builder Section */}
        <AgentBuilderSection />
        
        {/* Marketplace Preview Section */}
        <MarketplaceSection />
        
        {/* Testimonials Section */}
        <TestimonialsSection />
        
        {/* CTA Section */}
        <CTASection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
