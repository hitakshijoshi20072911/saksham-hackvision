import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroIllustration from '@/assets/hero-illustration.jpg';
import { ParticleBackground } from './ParticleBackground';

export function Hero() {
  return (
    <section className="min-h-screen pt-32 pb-16 px-6 relative overflow-hidden section-transition">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background -z-10" />
      <ParticleBackground />
      
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent" style={{ fontFamily: 'Times New Roman, serif' }}>Empowering Women Through Technology</span>
            </div>
            
            <h1 className="leading-tight animate-slide-in-left text-glow gradient-text" style={{ fontFamily: 'Times New Roman, serif', animationDelay: '0.2s' }}>
              Your Safety, Health, and Future—All in One Place
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed animate-slide-in-left" style={{ fontFamily: 'Times New Roman, serif', animationDelay: '0.3s' }}>
              Saksham is a comprehensive platform designed to support women with disabilities through 
              telehealth, community support, career opportunities, and emergency safety features.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              <Link to="/signup">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group" style={{ fontFamily: 'Times New Roman, serif' }}>
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" style={{ fontFamily: 'Times New Roman, serif' }}>
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fade-in-scale" style={{ animationDelay: '0.5s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-hover transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_60px_rgba(216,27,96,0.15)]">
              <img 
                src={heroIllustration} 
                alt="Empowering women through technology" 
                className="w-full h-auto image-hover transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
