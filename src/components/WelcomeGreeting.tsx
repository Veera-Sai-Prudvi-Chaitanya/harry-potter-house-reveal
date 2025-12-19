import { useEffect, useState } from 'react';
import { Gender } from '@/types/game';

interface WelcomeGreetingProps {
  gender: Gender;
  onComplete: () => void;
}

export function WelcomeGreeting({ gender, onComplete }: WelcomeGreetingProps) {
  const [showText, setShowText] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowText(true), 300);
    setTimeout(() => setShowSparkles(true), 800);
    setTimeout(() => onComplete(), 3000);
  }, [onComplete]);

  const title = gender === 'male' ? 'Wizard' : 'Witch';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Magical sparkles */}
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Magical glow effect */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent animate-pulse" />

      {/* Welcome text */}
      <div
        className={`text-center transition-all duration-1000 ${
          showText ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
      >
        <h1 
          className="font-heading text-5xl md:text-7xl text-primary mb-4"
          style={{
            textShadow: '0 0 40px hsl(var(--primary)), 0 0 80px hsl(var(--primary) / 0.5)',
            animation: 'pulse 2s ease-in-out infinite',
          }}
        >
          Welcome
        </h1>
        <h2 
          className="font-heading text-6xl md:text-8xl text-foreground"
          style={{
            textShadow: '0 0 30px hsl(var(--primary) / 0.8), 0 0 60px hsl(var(--primary) / 0.4)',
            WebkitTextStroke: '2px hsl(var(--primary))',
          }}
        >
          {title}!
        </h2>
      </div>

      {/* Animated wand trail */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2">
        <div 
          className={`w-1 h-32 bg-gradient-to-t from-primary via-primary/50 to-transparent transition-all duration-1000 ${
            showSparkles ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            boxShadow: '0 0 20px hsl(var(--primary)), 0 0 40px hsl(var(--primary) / 0.5)',
            animation: 'float 2s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
}
