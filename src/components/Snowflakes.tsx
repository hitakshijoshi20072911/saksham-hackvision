import { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  left: number;
  animationDuration: number;
  size: number;
  delay: number;
  opacity: number;
}

export const Snowflakes = () => {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    const flakes: Snowflake[] = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 8 + Math.random() * 15,
      size: 12 + Math.random() * 20,
      delay: Math.random() * 8,
      opacity: 0.8 + Math.random() * 0.2,
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute animate-snowfall"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          <div className="snowflake-3d">
            <div className="snowflake-inner bg-accent/60" />
          </div>
        </div>
      ))}
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10vh) translateX(0) rotateZ(0deg) rotateY(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(100px) rotateZ(180deg) rotateY(180deg);
          }
          100% {
            transform: translateY(110vh) translateX(-100px) rotateZ(360deg) rotateY(360deg);
          }
        }
        
        .animate-snowfall {
          animation: snowfall linear infinite;
        }
        
        .snowflake-3d {
          perspective: 1000px;
          transform-style: preserve-3d;
        }
        
        .snowflake-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          filter: blur(2px);
          box-shadow: 0 0 20px hsl(340 100% 70% / 1), 0 0 35px hsl(340 100% 80% / 0.6), 0 0 50px hsl(340 100% 90% / 0.4);
          animation: rotate3d 3s linear infinite;
          background: linear-gradient(135deg, hsl(340 100% 75% / 0.95), hsl(340 100% 85% / 0.95));
        }
        
        @keyframes rotate3d {
          0% {
            transform: rotateX(0deg) rotateY(0deg);
          }
          100% {
            transform: rotateX(360deg) rotateY(360deg);
          }
        }
      `}</style>
    </div>
  );
};
