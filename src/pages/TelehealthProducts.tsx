import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Prosthetic Arm - Advanced',
    price: '₹45,000',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    description: 'High-quality prosthetic arm with natural movement',
  },
  {
    id: 2,
    name: 'Digital Hearing Aid',
    price: '₹12,500',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400',
    description: 'Advanced digital hearing aid with noise cancellation',
  },
  {
    id: 3,
    name: 'Smart Blind Cane',
    price: '₹8,999',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=400',
    description: 'GPS-enabled smart cane with obstacle detection',
  },
  {
    id: 4,
    name: 'Wheelchair - Premium',
    price: '₹35,000',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=400',
    description: 'Lightweight, comfortable wheelchair with ergonomic design',
  },
  {
    id: 5,
    name: 'Prosthetic Leg - Standard',
    price: '₹55,000',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    description: 'Durable prosthetic leg with adjustable features',
  },
  {
    id: 6,
    name: 'Communication Board',
    price: '₹3,500',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
    description: 'Digital communication board for speech assistance',
  },
];

const TelehealthProducts = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 style={{ fontFamily: 'Times New Roman, serif' }}>Telehealth Products</h1>
          <p className="text-xl text-muted-foreground mt-4" style={{ fontFamily: 'Times New Roman, serif' }}>
            Browse our collection of prosthetics and mobility aids
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className="overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle style={{ fontFamily: 'Times New Roman, serif' }}>{product.name}</CardTitle>
                <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-accent" style={{ fontFamily: 'Times New Roman, serif' }}>
                    {product.price}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
                    Add to Cart
                  </Button>
                  <Button variant="outline" className="w-full" style={{ fontFamily: 'Times New Roman, serif' }}>
                    Try Virtually (AR)
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TelehealthProducts;
