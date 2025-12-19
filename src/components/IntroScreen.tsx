import { useEffect, useState } from 'react';
import hogwartsIntro from '@/assets/hogwarts-intro.jpg';
import { RefreshCw } from 'lucide-react';

interface IntroScreenProps {
  onComplete: () => void;
  onRefresh?: () => void;
}

export function IntroScreen({ onComplete, onRefresh }: IntroScreenProps) {
  const [fadeIn, setFadeIn] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') onComplete();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative z-10">
      <div className="flex flex-col items-center bg-background/40 backdrop-blur-sm rounded-3xl p-8 md:p-12">
        {/* Logo */}
        <div
          className={`transition-all duration-1000 ${
            fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          <div className="relative">
            <img
              src={hogwartsIntro}
              alt="Hogwarts Houses"
              className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-2xl border-4 border-primary/50"
              style={{ boxShadow: '0 0 60px hsl(var(--primary) / 0.5)' }}
            />
          </div>
        </div>

        {/* Title */}
        <h1
          className={`mt-6 font-heading text-3xl md:text-5xl lg:text-6xl text-primary text-center transition-all duration-700 ${
            showTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ textShadow: '0 0 30px hsl(45 80% 55% / 0.6)' }}
        >
          TYPE TOP ARENA
        </h1>

        {/* Subtitle */}
        <p
          className={`mt-2 font-body text-base md:text-lg lg:text-xl text-foreground/90 text-center transition-all duration-700 ${
            showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          The Magical Typing Tournament
        </p>

        {/* Enter Button */}
        <button
          onClick={onComplete}
          className={`mt-6 px-8 md:px-10 py-3 magical-button rounded-lg text-base md:text-lg transition-all duration-500 ${
            showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="relative z-10 text-primary font-heading">Enter the Great Hall</span>
        </button>

        {/* Hint */}
        <p className="mt-4 text-muted-foreground text-sm font-body">
          Press Enter or Click to Continue
        </p>

        {/* Refresh Button */}
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="mt-6 flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors font-body text-sm border border-border rounded-lg hover:border-destructive hover:text-destructive"
          >
            <RefreshCw className="w-4 h-4" />
            Reset All Counts
          </button>
        )}
      </div>
    </div>
  );
}
