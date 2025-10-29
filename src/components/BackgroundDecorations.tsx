import { useEffect, useState } from 'react';
import silkPearls from '@/assets/bg-decor/silk-pearls.jpg';
import pinkFlowers from '@/assets/bg-decor/pink-flowers.jpg';
import vogueCollage from '@/assets/bg-decor/vogue-collage.jpg';
import roses from '@/assets/bg-decor/roses.jpg';
import pinkBlossoms from '@/assets/bg-decor/pink-blossoms.jpg';

interface Decoration {
  id: number;
  image: string;
  top: string;
  left: string;
  rotation: number;
  scale: number;
  delay: number;
}

export const BackgroundDecorations = () => {
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const images = [silkPearls, pinkFlowers, vogueCollage, roses, pinkBlossoms];

  useEffect(() => {
    const decors: Decoration[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      image: images[i % images.length],
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      rotation: Math.random() * 360,
      scale: 0.6 + Math.random() * 0.4,
      delay: Math.random() * 5,
    }));
    setDecorations(decors);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {decorations.map((decor) => (
        <div
          key={decor.id}
          className="absolute w-64 h-64 animate-float-slow opacity-[0.08]"
          style={{
            top: decor.top,
            left: decor.left,
            transform: `rotate(${decor.rotation}deg) scale(${decor.scale})`,
            animationDelay: `${decor.delay}s`,
          }}
        >
          <img 
            src={decor.image} 
            alt="" 
            className="w-full h-full object-cover rounded-3xl blur-sm"
          />
        </div>
      ))}
    </div>
  );
};
