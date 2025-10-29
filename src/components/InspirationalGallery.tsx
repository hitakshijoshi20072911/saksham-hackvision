import { Card } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Quote } from 'lucide-react';
import womanSewing from '@/assets/gallery/woman-sewing.jpg';
import advocacySpeaker from '@/assets/gallery/advocacy-speaker.jpg';
import signLanguage from '@/assets/gallery/sign-language.jpg';
import wheelchairWoman from '@/assets/gallery/wheelchair-woman.jpg';
import confidentWoman from '@/assets/gallery/confident-woman.jpg';

const inspiringWomen = [
  {
    name: "Empowerment Through Skills",
    image: womanSewing,
    description: "Women with disabilities learning new skills and achieving economic independence through vocational training programs.",
    quote: "Every skill learned is a step towards independence and self-reliance."
  },
  {
    name: "Advocacy and Leadership",
    image: advocacySpeaker,
    description: "A quadriplegic founder and speaker working to change societal perspectives on persons living with disabilities.",
    quote: "Our voices matter, our stories inspire, and our determination changes the world."
  },
  {
    name: "Breaking Communication Barriers",
    image: signLanguage,
    description: "Women breaking barriers through sign language and advocating for inclusive communication in all spaces.",
    quote: "Communication is not just about words; it's about understanding and connection."
  },
  {
    name: "Mobility and Freedom",
    image: wheelchairWoman,
    description: "Celebrating the rights of persons with disabilities and their journey towards accessibility and equal opportunities.",
    quote: "A wheelchair is not a limitation; it's freedom on wheels."
  },
  {
    name: "Confidence and Style",
    image: confidentWoman,
    description: "Women with disabilities embracing their identity with confidence, style, and an unstoppable spirit.",
    quote: "Disability does not define me; my strength, courage, and dreams do."
  }
];

export function InspirationalGallery() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 px-6 bg-gradient-to-b from-background via-primary/10 to-accent/5 section-transition relative overflow-hidden" id="gallery">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--accent))_0%,_transparent_50%)]" />
      <div className="container mx-auto relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-shimmer drop-shadow-md" style={{ fontFamily: 'Times New Roman, serif' }}>Inspiring Women Who Changed the World</h2>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto" style={{ fontFamily: 'Times New Roman, serif' }}>
            Celebrating women with disabilities who inspire us with their courage, determination, and fresh perspectives
          </p>
        </div>

        <ScrollArea className="w-full whitespace-nowrap rounded-lg">
          <div className="flex gap-8 pb-6">
            {inspiringWomen.map((woman, index) => (
              <Card
                key={woman.name}
                className={`inline-block w-[400px] group hover:shadow-[0_20px_60px_rgba(216,27,96,0.25)] transition-all duration-500 animate-float border-2 border-accent/20 hover:border-accent/40 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${index * 0.15}s` : '0s',
                  animationDelay: `${index * 0.3}s`
                }}
              >
                <div className="p-0">
                  <div className="relative h-[400px] overflow-hidden rounded-t-lg">
                    <img
                      src={woman.image}
                      alt={woman.name}
                      className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/50 to-transparent" />
                  </div>
                  <div className="p-6 space-y-4 bg-gradient-to-b from-card to-primary/5">
                    <h3 className="text-2xl font-bold text-accent" style={{ fontFamily: 'Times New Roman, serif' }}>
                      {woman.name}
                    </h3>
                    <p className="text-foreground leading-relaxed whitespace-normal" style={{ fontFamily: 'Times New Roman, serif' }}>
                      {woman.description}
                    </p>
                    <div className="flex items-start gap-3 pt-4 border-t-2 border-accent/30">
                      <Quote className="h-7 w-7 text-accent flex-shrink-0 animate-pulse" />
                      <p className="italic text-accent font-semibold text-lg leading-relaxed whitespace-normal" style={{ fontFamily: 'Times New Roman, serif' }}>
                        {woman.quote}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="bg-accent/20" />
        </ScrollArea>
      </div>
    </section>
  );
}
