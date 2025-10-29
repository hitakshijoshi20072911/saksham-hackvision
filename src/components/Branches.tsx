import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Heart, Briefcase, Shield } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const branches = [
  {
    name: 'Community',
    icon: Users,
    gradient: 'linear-gradient(135deg, #B9E3E3, #F7C2CC)',
    link: '/community',
  },
  {
    name: 'Telehealth',
    icon: Heart,
    gradient: 'linear-gradient(135deg, #FADADD, #E75480)',
    link: '/telehealth',
  },
  {
    name: 'Jobs',
    icon: Briefcase,
    gradient: 'linear-gradient(135deg, #FFF6B7, #F2A2B0)',
    link: '/jobs',
  },
  {
    name: 'Safety',
    icon: Shield,
    gradient: 'linear-gradient(135deg, #C9F2D3, #F6B5C0)',
    link: '/safety',
  },
];

export function Branches() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 px-6 section-transition" id="branches">
      <div className="container mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-shimmer" style={{ fontFamily: 'Times New Roman, serif' }}>Our Services</h2>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            Explore the different ways we support and empower you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {branches.map((branch, index) => (
            <Link to={branch.link} key={branch.name}>
              <Card
                className={`overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 hover:scale-110 cursor-pointer animate-float ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  background: branch.gradient,
                  transitionDelay: isVisible ? `${index * 0.15}s` : '0s',
                  animationDelay: `${index * 0.25}s`,
                }}
              >
                <CardContent className="p-12 flex flex-col items-center text-center space-y-4">
                  <branch.icon className="h-16 w-16 text-white animate-float" />
                  <h3 className="text-white" style={{ fontFamily: 'Times New Roman, serif' }}>
                    {branch.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
