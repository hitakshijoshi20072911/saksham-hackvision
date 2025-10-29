import { Heart, Users, Briefcase, Shield, Accessibility, Video } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    icon: Video,
    title: 'Telehealth Access',
    description: 'Connect with healthcare professionals from the comfort of your home with secure video consultations.',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join a supportive network of women sharing experiences, advice, and encouragement.',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Emergency panic button and 24/7 support network for your safety and peace of mind.',
  },
  {
    icon: Accessibility,
    title: 'Assistive Tech',
    description: 'Access cutting-edge prosthetics and assistive devices with AR preview technology.',
  },
  {
    icon: Briefcase,
    title: 'Career Hub',
    description: 'Discover inclusive job opportunities and build skills with personalized recommendations.',
  },
  {
    icon: Heart,
    title: 'Wellness Tracking',
    description: 'Monitor your health journey with intuitive tools designed for your unique needs.',
  },
];

export function Features() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 px-6 bg-muted/20 section-transition" id="features">
      <div className="container mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-shimmer" style={{ fontFamily: 'Times New Roman, serif' }}>Comprehensive Support Features</h2>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            Everything you need to live safely, healthily, and confidently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`group hover:shadow-hover transition-all duration-500 hover:-translate-y-2 bg-accent text-white animate-float ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${index * 0.1}s` : '0s',
                animationDelay: `${index * 0.2}s`
              }}
            >
              <div className="p-8">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-accent transition-all duration-300 group-hover:scale-110">
                  <feature.icon className="h-6 w-6 text-white group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white" style={{ fontFamily: 'Times New Roman, serif' }}>{feature.title}</h3>
                <p className="text-base text-white/90" style={{ fontFamily: 'Times New Roman, serif' }}>
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
