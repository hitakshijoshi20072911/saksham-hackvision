import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Branches } from '@/components/Branches';
import { InspirationalGallery } from '@/components/InspirationalGallery';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen scroll-smooth">
      <Navbar />
      {/* Video Section */}
      <section className="w-full h-screen bg-gradient-to-b from-primary/5 to-background flex items-center justify-center section-transition">
        <div className="container mx-auto px-6 text-center">
          <div className="aspect-video max-w-5xl mx-auto rounded-2xl shadow-soft overflow-hidden">
            <video 
              className="w-full h-full object-cover rounded-2xl"
              controls
              playsInline
            >
              <source src="/1029 (1).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
      <Hero />
      <Features />
      <Branches />
      <InspirationalGallery />
      <Footer />
    </div>
  );
};

export default Index;
