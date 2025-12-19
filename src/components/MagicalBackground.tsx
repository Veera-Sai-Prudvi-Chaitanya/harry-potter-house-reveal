import { useEffect, useState } from 'react';
import arenaBg from '@/assets/arena-bg.jpg';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export function MagicalBackground() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const newSparkles: Sparkle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 3,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${arenaBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-background/70" />
      
      {/* Magical Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-background/90" />
      
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute rounded-full bg-primary sparkle"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            animationDelay: `${sparkle.delay}s`,
            boxShadow: '0 0 10px hsl(var(--primary))',
          }}
        />
      ))}
      
      {/* Floating Candles Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="absolute w-1 h-8 bg-gradient-to-t from-primary/80 to-primary/20 rounded-full floating-candle"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + Math.sin(i) * 10}%`,
              animationDelay: `${i * 0.5}s`,
              filter: 'blur(1px)',
            }}
          >
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary animate-pulse"
              style={{ boxShadow: '0 0 15px hsl(var(--primary))' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
