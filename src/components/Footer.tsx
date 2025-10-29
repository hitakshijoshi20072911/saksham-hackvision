import { Heart, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const links = {
    product: ['Features', 'Telehealth', 'Community', 'Jobs', 'Pricing'],
    company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
    resources: ['Documentation', 'Help Center', 'Privacy', 'Terms', 'Contact'],
  };

  return (
    <footer className="bg-black text-white border-t border-white/10 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-8 w-8 text-accent fill-accent" />
              <span className="text-2xl font-bold">Saksham</span>
            </div>
            <p className="text-white/80 mb-6 max-w-sm">
              Empowering women through accessible technology, healthcare, and community support.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                           hover:bg-accent hover:text-accent-foreground transition-all duration-360
                           hover:scale-110"
                  aria-label={`Social link ${i + 1}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4 capitalize">{category}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/70 hover:text-accent transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-white/70">
          <p>© 2025 Saksham. Built with love for women in tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
