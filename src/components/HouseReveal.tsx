import { useEffect, useState, useRef } from 'react';
import { House, HOUSE_INFO, HouseCounts, HOUSES } from '@/types/game';
import gryffindorLogo from '@/assets/gryffindor-new.jpg';
import slytherinLogo from '@/assets/slytherin-new.jpg';
import hufflepuffLogo from '@/assets/hufflepuff-new.jpg';
import ravenclawLogo from '@/assets/ravenclaw-new.jpg';

interface HouseRevealProps {
  house: House;
  houseCounts: HouseCounts;
  onContinue: () => void;
  onGoBack: () => void;
}

const HOUSE_LOGOS: Record<House, string> = {
  gryffindor: gryffindorLogo,
  slytherin: slytherinLogo,
  hufflepuff: hufflepuffLogo,
  ravenclaw: ravenclawLogo,
};

// Sparkle component for magical effects
function Sparkle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animation: `sparkle 1.5s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="w-3 h-3 relative">
        <div className="absolute inset-0 bg-primary rounded-full animate-ping" />
        <div className="absolute inset-0 bg-white rounded-full scale-50" />
      </div>
    </div>
  );
}

export function HouseReveal({ house, houseCounts, onContinue, onGoBack }: HouseRevealProps) {
  const [showEmblem, setShowEmblem] = useState(false);
  const [showName, setShowName] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const info = HOUSE_INFO[house];

  // Generate sparkles
  useEffect(() => {
    const newSparkles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, []);

  // Play magical sound effect
  useEffect(() => {
    // Create a magical chime sound using Web Audio API
    const playMagicalSound = () => {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Create multiple oscillators for a rich magical sound
        const playNote = (frequency: number, startTime: number, duration: number) => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0, audioContext.currentTime + startTime);
          gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + startTime + 0.05);
          gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + startTime + duration);
          
          oscillator.start(audioContext.currentTime + startTime);
          oscillator.stop(audioContext.currentTime + startTime + duration);
        };

        // Play a magical ascending arpeggio
        playNote(523.25, 0, 0.5);     // C5
        playNote(659.25, 0.15, 0.5);  // E5
        playNote(783.99, 0.3, 0.5);   // G5
        playNote(1046.50, 0.45, 0.8); // C6 (longer)
        
        // Add shimmer effect
        playNote(1318.51, 0.6, 0.4);  // E6
        playNote(1567.98, 0.7, 0.6);  // G6
      } catch (e) {
        console.log('Audio not supported');
      }
    };

    const timer = setTimeout(playMagicalSound, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setTimeout(() => setShowEmblem(true), 500);
    setTimeout(() => setShowName(true), 1500);
    setTimeout(() => setShowDetails(true), 2500);
    setTimeout(() => setShowButton(true), 3500);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-8 pt-24 house-${house} relative overflow-hidden`}>
      {/* Sparkles background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparkles.map((sparkle) => (
          <Sparkle key={sparkle.id} delay={sparkle.delay} x={sparkle.x} y={sparkle.y} />
        ))}
      </div>

      {/* Magical light rays */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${showEmblem ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background: `radial-gradient(circle at 50% 40%, ${info.colors[0]}40 0%, transparent 50%)`,
        }}
      />

      {/* House Counts - Top Center */}
      <div
        className={`fixed top-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4 px-6 py-3 bg-card/90 backdrop-blur-sm rounded-lg border border-border transition-all duration-1000 ${
          showDetails ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {HOUSES.map((h) => {
          const houseInfo = HOUSE_INFO[h];
          return (
            <div key={h} className="flex items-center gap-2">
              <span className="font-heading text-sm font-bold text-white">
                {houseInfo.name}:
              </span>
              <span className="text-white font-bold">{houseCounts[h]}</span>
            </div>
          );
        })}
      </div>

      {/* Floating particles around emblem */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: info.colors[0],
              left: `${45 + Math.random() * 10}%`,
              top: `${30 + Math.random() * 20}%`,
              animation: `float ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              boxShadow: `0 0 6px ${info.colors[0]}`,
            }}
          />
        ))}
      </div>

      {/* House Logo */}
      <div
        className={`transition-all duration-1000 relative ${
          showEmblem ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          filter: showEmblem ? `drop-shadow(0 0 40px ${info.colors[0]})` : 'none',
        }}
      >
        {/* Rotating glow ring */}
        <div 
          className="absolute -inset-4 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, ${info.colors[0]}00, ${info.colors[0]}, ${info.colors[0]}00)`,
            animation: 'spin 4s linear infinite',
            filter: 'blur(8px)',
          }}
        />
        <img
          src={HOUSE_LOGOS[house]}
          alt={`${info.name} Logo`}
          className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 relative z-10"
          style={{ borderColor: info.colors[0], boxShadow: `0 0 60px ${info.colors[0]}60` }}
        />
      </div>

      {/* House Name - Bold with house color and white text stroke */}
      <h1
        className={`mt-8 font-heading text-5xl md:text-7xl text-center font-bold transition-all duration-1000 ${
          showName ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ 
          color: info.colors[0], 
          textShadow: `0 0 30px ${info.colors[0]}, 0 0 60px ${info.colors[0]}`,
          WebkitTextStroke: '2px white',
          paintOrder: 'stroke fill',
        }}
      >
        {info.name.toUpperCase()}!
      </h1>

      {/* All the Best Message */}
      <p
        className={`mt-8 font-heading text-3xl md:text-4xl text-primary text-center transition-all duration-1000 ${
          showDetails ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          textShadow: '0 0 30px hsl(var(--primary) / 0.6)'
        }}
      >
        All the Best!
      </p>

      {/* Next Participant Button */}
      <div
        className={`mt-12 flex flex-col gap-4 transition-all duration-500 ${
          showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <button
          onClick={onGoBack}
          className="px-12 py-4 rounded-lg text-xl font-bold transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
          style={{
            boxShadow: `0 0 30px hsl(var(--primary) / 0.5)`,
          }}
        >
          Next Participant
        </button>
      </div>
    </div>
  );
}
