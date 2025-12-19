import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface WelcomeAnimationProps {
  onComplete: () => void;
}

export function WelcomeAnimation({ onComplete }: WelcomeAnimationProps) {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showHogwarts, setShowHogwarts] = useState(false);
  const [showFortune, setShowFortune] = useState(false);
  const [showMagic, setShowMagic] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowWelcome(true), 300);
    setTimeout(() => setShowHogwarts(true), 1200);
    setTimeout(() => setShowMagic(true), 2000);
    setTimeout(() => setShowFortune(true), 2800);
    setTimeout(() => setFadeOut(true), 4500);
    setTimeout(() => onComplete(), 5200);
  }, [onComplete]);

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center p-8 transition-opacity duration-700 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Magical sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {showMagic && Array.from({ length: 20 }).map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-primary animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random() * 0.8 + 0.2,
              width: `${Math.random() * 20 + 10}px`,
              height: `${Math.random() * 20 + 10}px`,
            }}
          />
        ))}
      </div>

      {/* Welcome Text */}
      <h1
        className={`font-heading text-4xl md:text-6xl lg:text-7xl text-center transition-all duration-1000 ${
          showWelcome ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ 
          color: 'hsl(var(--primary))',
          textShadow: '0 0 40px hsl(var(--primary) / 0.8), 0 0 80px hsl(var(--primary) / 0.4)'
        }}
      >
        Welcome
      </h1>

      {/* To Hogwarts */}
      <h2
        className={`mt-4 font-heading text-5xl md:text-7xl lg:text-8xl text-center transition-all duration-1000 ${
          showHogwarts ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
        style={{ 
          color: 'hsl(var(--foreground))',
          textShadow: '0 0 30px hsl(var(--primary) / 0.6)'
        }}
      >
        to <span className="text-primary">HOGWARTS</span>
      </h2>

      {/* Magical wand trail animation */}
      {showMagic && (
        <div className="mt-8 flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
          <div className="w-2 h-2 bg-primary rounded-full animate-ping" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-ping" style={{ animationDelay: '0.4s' }} />
        </div>
      )}

      {/* Subtitle */}
      <p
        className={`mt-6 font-body text-xl md:text-2xl text-muted-foreground text-center transition-all duration-1000 ${
          showMagic ? 'opacity-100' : 'opacity-0'
        }`}
      >
        School of Witchcraft and Wizardry
      </p>

      {/* FORTUNE instruction */}
      <p
        className={`mt-10 font-heading text-2xl md:text-3xl text-primary text-center transition-all duration-1000 ${
          showFortune ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ 
          textShadow: '0 0 20px hsl(var(--primary) / 0.6)'
        }}
      >
        Type <span className="font-bold text-foreground">FORTUNE</span> to discover your house...
      </p>
    </div>
  );
}
