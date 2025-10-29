import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement authentication
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-16">
        <div className="max-w-md mx-auto">
          <Card className="shadow-soft hover:shadow-hover transition-all duration-300 animate-slide-up">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Heart className="h-12 w-12 text-accent fill-accent animate-float" />
              </div>
              <CardTitle className="text-3xl" style={{ fontFamily: 'Times New Roman, serif' }}>Welcome Back</CardTitle>
              <CardDescription style={{ fontFamily: 'Times New Roman, serif' }}>
                Login to continue your journey with Saksham
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" style={{ fontFamily: 'Times New Roman, serif' }}>Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" style={{ fontFamily: 'Times New Roman, serif' }}>Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                  />
                </div>
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" style={{ fontFamily: 'Times New Roman, serif' }}>
                  Login
                </Button>
                <p className="text-center text-sm" style={{ fontFamily: 'Times New Roman, serif' }}>
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-accent hover:underline">
                    Sign up here
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
