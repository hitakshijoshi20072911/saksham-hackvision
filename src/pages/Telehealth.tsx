import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Package, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Telehealth = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="text-center mb-16 animate-slide-up">
          <Heart className="h-20 w-20 text-accent mx-auto mb-6 animate-float" />
          <h1 style={{ fontFamily: 'Times New Roman, serif' }}>Telehealth Services</h1>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            Access healthcare services, browse products, and track your wellness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Link to="/telehealth/appointments">
            <Card className="shadow-soft hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer animate-slide-up h-full">
              <CardHeader className="text-center">
                <Calendar className="h-16 w-16 text-accent mx-auto mb-4 animate-float" />
                <CardTitle style={{ fontFamily: 'Times New Roman, serif' }}>Book Appointment</CardTitle>
                <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                  Schedule consultations with psychologists, physiologists, and specialists
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/telehealth/products">
            <Card className="shadow-soft hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer animate-slide-up h-full" style={{ animationDelay: '0.1s' }}>
              <CardHeader className="text-center">
                <Package className="h-16 w-16 text-accent mx-auto mb-4 animate-float" />
                <CardTitle style={{ fontFamily: 'Times New Roman, serif' }}>Browse Products</CardTitle>
                <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                  Explore prosthetics, mobility aids, and telehealth products
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <a href="https://www.shesync.live/" target="_blank" rel="noopener noreferrer">
            <Card className="shadow-soft hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer animate-slide-up h-full" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="text-center">
                <Heart className="h-16 w-16 text-accent mx-auto mb-4 animate-float" />
                <CardTitle style={{ fontFamily: 'Times New Roman, serif' }}>Period Tracker</CardTitle>
                <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                  Track your menstrual cycle and manage your wellness
                </CardDescription>
              </CardHeader>
            </Card>
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Telehealth;
