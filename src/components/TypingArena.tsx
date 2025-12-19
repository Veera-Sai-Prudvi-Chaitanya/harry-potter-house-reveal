import { useState, useEffect, useCallback, useRef } from 'react';
import { House, HOUSE_INFO, Player, TYPING_TEXTS, TypingStats } from '@/types/game';
import { HouseEmblem } from './HouseEmblem';
import { Timer, Target, Zap } from 'lucide-react';

interface TypingArenaProps {
  playerHouse: House;
  opponent: Player;
  level: number;
  onComplete: (stats: TypingStats, won: boolean, points: number) => void;
  onBack: () => void;
}

export function TypingArena({ playerHouse, opponent, level, onComplete, onBack }: TypingArenaProps) {
  const [text] = useState(() => TYPING_TEXTS[Math.floor(Math.random() * TYPING_TEXTS.length)]);
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [correctChars, setCorrectChars] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const playerInfo = HOUSE_INFO[playerHouse];
  const opponentInfo = HOUSE_INFO[opponent.house];

  // Calculate stats with error penalty
  const calculateStats = useCallback((): TypingStats & { adjustedSpeed: number } => {
    const timeElapsed = currentTime / 1000 / 60; // in minutes
    const words = typedText.trim().split(/\s+/).length;
    const rawWpm = timeElapsed > 0 ? Math.round(words / timeElapsed) : 0;
    
    // Apply error penalty: lose 1% speed per error
    const errorPenalty = Math.min(errorCount, 50); // Cap at 50% penalty
    const adjustedSpeed = Math.max(0, Math.round(rawWpm * (1 - errorPenalty / 100)));
    
    const accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;

    return {
      wpm: rawWpm,
      accuracy,
      correctChars,
      totalChars: typedText.length,
      timeElapsed: currentTime,
      adjustedSpeed,
    };
  }, [currentTime, typedText, correctChars, errorCount]);

  // Timer
  useEffect(() => {
    if (startTime && !isComplete) {
      const interval = setInterval(() => {
        setCurrentTime(Date.now() - startTime);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [startTime, isComplete]);

  // Handle typing
  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Count correct characters and errors
    let correct = 0;
    let errors = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === text[i]) {
        correct++;
      } else {
        errors++;
      }
    }
    setCorrectChars(correct);
    setErrorCount(errors);
    setTypedText(value);

    // Check if complete
    if (value.length >= text.length) {
      setIsComplete(true);
      
      const finalAccuracy = Math.round((correct / value.length) * 100);
      const timeElapsedMs = Date.now() - (startTime || Date.now());
      const timeElapsedMin = timeElapsedMs / 1000 / 60;
      const words = value.trim().split(/\s+/).length;
      const rawWpm = timeElapsedMin > 0 ? Math.round(words / timeElapsedMin) : 0;
      const errorPenalty = Math.min(errors, 50);
      const adjustedSpeed = Math.max(0, Math.round(rawWpm * (1 - errorPenalty / 100)));
      
      const stats: TypingStats = {
        wpm: rawWpm,
        accuracy: finalAccuracy,
        correctChars: correct,
        totalChars: value.length,
        timeElapsed: timeElapsedMs,
      };
      
      // Calculate points: adjusted speed * accuracy percentage
      const points = Math.round(adjustedSpeed * (finalAccuracy / 100));
      
      // Win if accuracy > 80% and adjusted speed > 20
      const won = finalAccuracy >= 80 && adjustedSpeed >= 20;
      
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          onComplete(stats, won, points);
        }, 600);
      }, 1500);
    }
  }, [startTime, text, onComplete]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const stats = calculateStats();
  const progress = (typedText.length / text.length) * 100;

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      onBack();
    }, 600);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-8 pt-20 ${isExiting ? 'animate-slide-out-down' : 'animate-slide-in-up'}`}>
      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-4xl mb-8">
        {/* Player */}
        <div className="flex items-center gap-3">
          <HouseEmblem house={playerHouse} size="sm" />
          <div>
            <p 
              className="font-heading text-lg font-bold text-stroke-white" 
              style={{ color: playerInfo.colors[0] }}
            >
              You
            </p>
            <p className="text-muted-foreground text-sm">{playerInfo.name}</p>
          </div>
        </div>

        {/* VS */}
        <div className="font-heading text-3xl text-primary text-shadow-glow">
          VS
        </div>

        {/* Opponent */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p 
              className="font-heading text-lg font-bold text-stroke-white" 
              style={{ color: opponentInfo.colors[0] }}
            >
              {opponent.name}
            </p>
            <p className="text-muted-foreground text-sm">{opponentInfo.name}</p>
          </div>
          <HouseEmblem house={opponent.house} size="sm" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex gap-8 mb-8">
        <div className="flex items-center gap-2 text-foreground">
          <Timer className="w-5 h-5 text-primary" />
          <span className="font-heading text-xl">
            {Math.floor(currentTime / 1000)}s
          </span>
        </div>
        <div className="flex items-center gap-2 text-foreground">
          <Zap className="w-5 h-5 text-primary" />
          <span className="font-heading text-xl">
            {stats.adjustedSpeed} WPM
          </span>
          {errorCount > 0 && (
            <span className="text-destructive text-sm">(-{Math.min(errorCount, 50)}%)</span>
          )}
        </div>
        <div className="flex items-center gap-2 text-foreground">
          <Target className="w-5 h-5 text-primary" />
          <span className="font-heading text-xl">
            {stats.accuracy}%
          </span>
        </div>
      </div>

      {/* Typing Area */}
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="h-2 bg-muted rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Text Display */}
        <div className="p-8 rounded-xl magical-border bg-card/80 mb-6">
          <p className="font-body text-xl leading-relaxed">
            {text.split('').map((char, index) => {
              let className = 'text-muted-foreground';
              
              if (index < typedText.length) {
                if (typedText[index] === char) {
                  className = 'text-primary';
                } else {
                  className = 'text-destructive bg-destructive/20';
                }
              } else if (index === typedText.length) {
                className = 'text-foreground border-b-2 border-primary typing-cursor';
              }

              return (
                <span key={index} className={className}>
                  {char}
                </span>
              );
            })}
          </p>
        </div>

        {/* Hidden Input */}
        <input
          ref={inputRef}
          type="text"
          value={typedText}
          onChange={handleInput}
          className="opacity-0 absolute"
          disabled={isComplete}
          autoFocus
        />

        {/* Instructions */}
        {!startTime && (
          <p className="text-center text-muted-foreground font-body animate-pulse">
            Start typing to begin...
          </p>
        )}

        {/* Completion Message */}
        {isComplete && (
          <div className="text-center animate-scale-in">
            <p className="font-heading text-2xl text-primary text-shadow-glow">
              {stats.accuracy >= 80 && stats.adjustedSpeed >= 20 ? '✨ Victory! ✨' : 'Challenge Complete'}
            </p>
            <p className="mt-2 text-foreground font-body">
              Points Earned: <span className="text-primary font-bold">{Math.round(stats.adjustedSpeed * (stats.accuracy / 100))}</span>
            </p>
          </div>
        )}
      </div>

      {/* Back Button (only before starting) */}
      {!startTime && (
        <button
          onClick={handleBack}
          className="mt-8 px-8 py-3 text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          ← Back to Opponent Select
        </button>
      )}
    </div>
  );
}
