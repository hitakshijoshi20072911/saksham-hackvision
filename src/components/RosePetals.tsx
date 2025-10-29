import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  size: number;
  rotation: number;
  swayAmount: number;
  shape: number;
  color: string;
}

const petalShapes = [
  // Elongated curved petal
  { path: "M50,10 Q70,30 65,60 Q60,80 50,90 Q40,80 35,60 Q30,30 50,10 Z", viewBox: "0 0 100 100" },
  // Round petal
  { path: "M50,20 Q75,35 75,60 Q75,85 50,90 Q25,85 25,60 Q25,35 50,20 Z", viewBox: "0 0 100 100" },
  // Curved flowing petal
  { path: "M45,10 Q80,25 85,55 Q87,75 70,90 Q50,95 35,85 Q20,70 30,45 Q35,25 45,10 Z", viewBox: "0 0 100 100" },
  // Small curved petal
  { path: "M50,25 Q65,35 67,55 Q65,70 50,75 Q35,70 33,55 Q35,35 50,25 Z", viewBox: "0 0 100 100" },
  // Twisted petal
  { path: "M48,15 Q75,20 82,50 Q80,75 58,88 Q40,85 32,60 Q28,35 48,15 Z", viewBox: "0 0 100 100" },
];

const petalColors = [
  'hsl(340, 77%, 78%)', // Light pink
  'hsl(340, 77%, 68%)', // Medium light pink
  'hsl(340, 77%, 58%)', // Medium pink
  'hsl(340, 82%, 63%)', // Vibrant pink
  'hsl(345, 77%, 70%)', // Soft rose
];

export const RosePetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const petalArray: Petal[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${8 + Math.random() * 12}s`,
      animationDelay: `${Math.random() * 10}s`,
      size: 25 + Math.random() * 35,
      rotation: Math.random() * 360,
      swayAmount: 30 + Math.random() * 50,
      shape: Math.floor(Math.random() * petalShapes.length),
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));
    setPetals(petalArray);
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[3] overflow-hidden">
        {petals.map((petal) => {
          const shape = petalShapes[petal.shape];
          return (
            <div
              key={petal.id}
              className="absolute animate-petal-fall opacity-50"
              style={{
                left: petal.left,
                top: '-80px',
                width: `${petal.size}px`,
                height: `${petal.size}px`,
                animationDuration: petal.animationDuration,
                animationDelay: petal.animationDelay,
                '--sway-amount': `${petal.swayAmount}px`,
              } as React.CSSProperties}
            >
              <div
                className="w-full h-full animate-petal-rotate"
                style={{
                  animationDuration: `${2.5 + Math.random() * 3}s`,
                }}
              >
                <svg viewBox={shape.viewBox} className="w-full h-full drop-shadow-md">
                  <defs>
                    <linearGradient id={`petal-gradient-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={petal.color} stopOpacity="0.95" />
                      <stop offset="50%" stopColor={petal.color} stopOpacity="1" />
                      <stop offset="100%" stopColor={petal.color} stopOpacity="0.85" />
                    </linearGradient>
                    <filter id={`shadow-${petal.id}`}>
                      <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                      <feOffset dx="1" dy="2" result="offsetblur"/>
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="0.3"/>
                      </feComponentTransfer>
                      <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d={shape.path}
                    fill={`url(#petal-gradient-${petal.id})`}
                    filter={`url(#shadow-${petal.id})`}
                    transform={`rotate(${petal.rotation} 50 50)`}
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes petal-fall {
          0% {
            transform: translateY(-50px) translateX(0) rotateX(0deg) rotateY(0deg);
          }
          100% {
            transform: translateY(calc(100vh + 50px)) translateX(var(--sway-amount)) rotateX(720deg) rotateY(360deg);
          }
        }

        @keyframes petal-rotate {
          0%, 100% {
            transform: rotateZ(0deg);
          }
          50% {
            transform: rotateZ(180deg);
          }
        }

        .animate-petal-fall {
          animation: petal-fall linear infinite;
        }

        .animate-petal-rotate {
          animation: petal-rotate ease-in-out infinite;
        }
      `}</style>
    </>
  );
};
