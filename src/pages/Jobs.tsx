import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Briefcase } from 'lucide-react';

const Jobs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="text-center animate-slide-up">
          <Briefcase className="h-20 w-20 text-accent mx-auto mb-6 animate-float" />
          <h1 style={{ fontFamily: 'Times New Roman, serif' }}>Jobs Hub</h1>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            Find meaningful employment opportunities tailored for you
          </p>
          <div className="mt-12 p-12 bg-card rounded-2xl shadow-soft">
            <p className="text-lg" style={{ fontFamily: 'Times New Roman, serif' }}>
              Jobs portal coming soon! We're building a comprehensive platform to connect you with inclusive employers.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Jobs;
