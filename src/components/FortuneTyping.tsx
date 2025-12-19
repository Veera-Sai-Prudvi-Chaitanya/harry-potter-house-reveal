import { useState, useEffect, useCallback } from 'react';
import { House, HOUSES } from '@/types/game';
import sortingHatImg from '@/assets/sorting-hat.jpg';

interface FortuneTypingProps {
  onHouseRevealed: (house: House) => void;
  onBack: () => void;
}

const FORTUNE_WORD = 'FORTUNE';

export function FortuneTyping({ onHouseRevealed }: FortuneTypingProps) {
  const [typedChars, setTypedChars] = useState('');
  const [isRevealing, setIsRevealing] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<House | null>(null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isRevealing) return;
    
    const key = e.key.toUpperCase();
    const nextChar = FORTUNE_WORD[typedChars.length];
    
    if (key === nextChar) {
      const newTyped = typedChars + key;
      setTypedChars(newTyped);
      
      if (newTyped === FORTUNE_WORD) {
        // Randomly select a house
        const randomHouse = HOUSES[Math.floor(Math.random() * HOUSES.length)];
        setSelectedHouse(randomHouse);
        setIsRevealing(true);
        
        setTimeout(() => {
          onHouseRevealed(randomHouse);
        }, 3000);
      }
    } else if (key.length === 1 && key.match(/[A-Z]/)) {
      // Wrong key - reset
      setTypedChars('');
    }
  }, [typedChars, isRevealing, onHouseRevealed]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in relative overflow-hidden">
      {/* Magical floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {!isRevealing ? (
        <>
          {/* Sorting Hat Image */}
          <div className="mb-8 relative">
            <div 
              className="absolute inset-0 bg-primary/30 rounded-full blur-3xl animate-pulse"
              style={{ transform: 'scale(1.5)' }}
            />
            <img
              src={sortingHatImg}
              alt="Sorting Hat"
              className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-primary/50 relative z-10"
              style={{
                boxShadow: '0 0 40px hsl(var(--primary) / 0.5), 0 0 80px hsl(var(--primary) / 0.3)',
                animation: 'float 3s ease-in-out infinite',
              }}
            />
          </div>

          {/* Instructions */}
          <h2 className="font-heading text-3xl md:text-4xl text-primary text-shadow-glow text-center mb-4">
            The Sorting Hat Awaits
          </h2>
          <p className="text-muted-foreground font-body text-xl text-center mb-12">
            Type <span className="text-primary font-bold">FORTUNE</span> to discover your house
          </p>

          {/* Typing Display */}
          <div className="flex gap-3 mb-8">
            {FORTUNE_WORD.split('').map((char, index) => {
              const isTyped = index < typedChars.length;
              const isCurrent = index === typedChars.length;
              
              return (
                <div
                  key={index}
                  className={`w-14 h-16 md:w-16 md:h-20 flex items-center justify-center rounded-lg border-2 font-heading text-3xl md:text-4xl transition-all duration-300 ${
                    isTyped
                      ? 'bg-primary/20 border-primary text-primary animate-scale-in'
                      : isCurrent
                      ? 'border-primary/50 typing-cursor bg-card/50'
                      : 'border-border/50 bg-card/30 text-muted-foreground/30'
                  }`}
                  style={isTyped ? { boxShadow: '0 0 15px hsl(var(--primary) / 0.5)' } : {}}
                >
                  {char}
                </div>
              );
            })}
          </div>

          {/* Progress Hint */}
          <p className="text-muted-foreground/60 font-body text-sm">
            {typedChars.length === 0
              ? 'Start typing...'
              : `${typedChars.length}/${FORTUNE_WORD.length} letters`}
          </p>
        </>
      ) : (
        /* Revealing Animation */
        <div className="text-center animate-scale-in relative">
          {/* Magical burst effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-primary rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${i * 30}deg) translateY(-100px)`,
                  animation: 'ping 1s ease-out infinite',
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
          
          <div 
            className="w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden"
            style={{
              boxShadow: '0 0 60px hsl(var(--primary)), 0 0 120px hsl(var(--primary) / 0.5)',
              animation: 'pulse 1s ease-in-out infinite',
            }}
          >
            <img
              src={sortingHatImg}
              alt="Sorting Hat"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-heading text-4xl text-primary text-shadow-glow mb-4">
            The Hat Has Decided...
          </h2>
          <p className="text-foreground/80 font-body text-xl">
            Your destiny awaits...
          </p>
        </div>
      )}
    </div>
  );
}
