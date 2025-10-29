import { useState, useEffect } from 'react';
import { Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Link, useLocation } from 'react-router-dom';
import sakshamLogo from '@/assets/saksham-logo.png';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled ? 'h-14 bg-card/95 backdrop-blur-lg shadow-md' : 'h-18 bg-transparent'
    }`}>
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={sakshamLogo} alt="Saksham Logo" className="h-12 w-auto object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-8" style={{ fontFamily: 'Times New Roman, serif' }}>
          <Link to="/" className={`nav-link text-sm font-medium hover:text-accent transition-colors ${isActive('/') ? 'text-accent' : ''}`}>Home</Link>
          <Link to="/community" className={`nav-link text-sm font-medium hover:text-accent transition-colors ${isActive('/community') ? 'text-accent' : ''}`}>Community</Link>
          <Link to="/telehealth" className={`nav-link text-sm font-medium hover:text-accent transition-colors ${isActive('/telehealth') ? 'text-accent' : ''}`}>Telehealth</Link>
          <Link to="/jobs" className={`nav-link text-sm font-medium hover:text-accent transition-colors ${isActive('/jobs') ? 'text-accent' : ''}`}>Jobs</Link>
          <Link to="/safety" className={`nav-link text-sm font-medium hover:text-accent transition-colors ${isActive('/safety') ? 'text-accent' : ''}`}>Safety</Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="Voice Navigation">
            <Mic className="h-5 w-5" />
          </Button>
          <ThemeToggle />
          <Link to="/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link to="/signup">
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
