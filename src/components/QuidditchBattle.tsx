import { useState, useEffect, useCallback } from 'react';
import { House, HOUSE_INFO, Player, TypingStats, TYPING_TEXTS } from '@/types/game';
import gryffindorLogo from '@/assets/gryffindor-logo.jpg';
import slytherinLogo from '@/assets/slytherin-logo.jpg';
import hufflepuffLogo from '@/assets/hufflepuff-logo.jpg';
import ravenclawLogo from '@/assets/ravenclaw-logo.jpg';
import { Trophy, Crown } from 'lucide-react';

interface QuidditchBattleProps {
  playerHouse: House;
  playerName: string;
  onComplete: (won: boolean, stats: TypingStats) => void;
  onBack: () => void;
}

interface BattlePlayer {
  id: string;
  name: string;
  house: House;
  progress: number;
  wpm: number;
  accuracy: number;
  finished: boolean;
  finishTime: number;
}

const HOUSE_LOGOS: Record<House, string> = {
  gryffindor: gryffindorLogo,
  slytherin: slytherinLogo,
  hufflepuff: hufflepuffLogo,
  ravenclaw: ravenclawLogo,
};

const HOUSE_CHAMPIONS: Record<House, string> = {
  gryffindor: 'Harry Potter',
  slytherin: 'Draco Malfoy',
  hufflepuff: 'Cedric Diggory',
  ravenclaw: 'Luna Lovegood',
};

export function QuidditchBattle({ playerHouse, playerName, onComplete, onBack }: QuidditchBattleProps) {
  const [phase, setPhase] = useState<'intro' | 'battle' | 'results'>('intro');
  const [text] = useState(TYPING_TEXTS[Math.floor(Math.random() * TYPING_TEXTS.length)]);
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalTyped, setTotalTyped] = useState(0);
  
  const [players, setPlayers] = useState<BattlePlayer[]>(() => {
    const houses: House[] = ['gryffindor', 'slytherin', 'hufflepuff', 'ravenclaw'];
    return houses.map(house => ({
      id: house,
      name: house === playerHouse ? playerName : HOUSE_CHAMPIONS[house],
      house,
      progress: 0,
      wpm: 0,
      accuracy: 100,
      finished: false,
      finishTime: 0,
    }));
  });

  const [winner, setWinner] = useState<BattlePlayer | null>(null);

  // Timer
  useEffect(() => {
    if (phase !== 'battle' || !startTime) return;
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 100);
    return () => clearInterval(interval);
  }, [phase, startTime]);

  // Simulate AI opponents
  useEffect(() => {
    if (phase !== 'battle') return;
    
    const interval = setInterval(() => {
      setPlayers(prev => prev.map(p => {
        if (p.house === playerHouse || p.finished) return p;
        
        // Random typing speed for AI (30-80 WPM equivalent)
        const speedFactor = 0.3 + Math.random() * 0.5;
        const progressIncrease = speedFactor * 0.8;
        const newProgress = Math.min(p.progress + progressIncrease, 100);
        
        if (newProgress >= 100 && !p.finished) {
          return { ...p, progress: 100, finished: true, finishTime: Date.now() };
        }
        
        return { 
          ...p, 
          progress: newProgress,
          wpm: Math.floor(30 + Math.random() * 50),
          accuracy: Math.floor(85 + Math.random() * 15),
        };
      }));
    }, 200);

    return () => clearInterval(interval);
  }, [phase, playerHouse]);

  // Check for winner
  useEffect(() => {
    if (phase !== 'battle') return;
    
    const finishedPlayers = players.filter(p => p.finished);
    if (finishedPlayers.length > 0 && !winner) {
      const firstFinisher = finishedPlayers.sort((a, b) => a.finishTime - b.finishTime)[0];
      setWinner(firstFinisher);
      setTimeout(() => setPhase('results'), 1500);
    }
  }, [players, phase, winner]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (phase !== 'battle') return;
    if (e.key.length === 1 || e.key === 'Backspace') {
      if (!startTime) setStartTime(Date.now());
      
      if (e.key === 'Backspace') {
        setTypedText(prev => prev.slice(0, -1));
      } else {
        const expectedChar = text[typedText.length];
        const isCorrect = e.key === expectedChar;
        
        setTypedText(prev => prev + e.key);
        setTotalTyped(prev => prev + 1);
        if (isCorrect) setCorrectChars(prev => prev + 1);
        
        // Update player progress
        const newProgress = ((typedText.length + 1) / text.length) * 100;
        const elapsedMinutes = startTime ? (Date.now() - startTime) / 60000 : 0;
        const wordsTyped = (typedText.length + 1) / 5;
        const wpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;
        const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;
        
        setPlayers(prev => prev.map(p => {
          if (p.house !== playerHouse) return p;
          
          if (newProgress >= 100 && !p.finished) {
            return { ...p, progress: 100, wpm, accuracy, finished: true, finishTime: Date.now() };
          }
          return { ...p, progress: newProgress, wpm, accuracy };
        }));
      }
    }
  }, [phase, startTime, text, typedText, totalTyped, correctChars, playerHouse]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const startBattle = () => {
    setPhase('battle');
  };

  const handleFinish = () => {
    const player = players.find(p => p.house === playerHouse);
    const won = winner?.house === playerHouse;
    
    onComplete(won, {
      wpm: player?.wpm || 0,
      accuracy: player?.accuracy || 0,
      correctChars,
      totalChars: totalTyped,
      timeElapsed: startTime ? (Date.now() - startTime) / 1000 : 0,
    });
  };

  // Sort players by progress for ranking
  const rankedPlayers = [...players].sort((a, b) => {
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.progress - a.progress;
  });

  if (phase === 'intro') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in">
        <h1 className="font-heading text-4xl md:text-6xl text-primary mb-8 text-center"
          style={{ textShadow: '0 0 30px hsl(var(--primary) / 0.6)' }}>
          Quidditch Finals
        </h1>
        
        <p className="font-body text-xl text-foreground/90 mb-8 text-center">
          The final battle among the four house champions!
        </p>

        {/* Four Players */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {players.map(p => (
            <div 
              key={p.id}
              className={`flex flex-col items-center p-4 rounded-xl border-2 ${
                p.house === playerHouse ? 'bg-primary/20 border-primary' : 'bg-card/50 border-border'
              }`}
            >
              <img
                src={HOUSE_LOGOS[p.house]}
                alt={p.house}
                className="w-16 h-16 rounded-full object-cover mb-2"
                style={{ borderColor: HOUSE_INFO[p.house].colors[0], borderWidth: 2 }}
              />
              <span className="font-heading text-sm font-bold text-stroke-white" style={{ color: HOUSE_INFO[p.house].colors[0] }}>
                {p.name}
              </span>
              <span className="text-xs text-muted-foreground capitalize">{p.house}</span>
              {p.house === playerHouse && (
                <span className="mt-1 text-xs text-primary font-bold">(You)</span>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={startBattle}
          className="px-12 py-4 rounded-lg text-xl font-bold bg-primary text-primary-foreground"
          style={{ boxShadow: '0 0 30px hsl(var(--primary) / 0.5)' }}
        >
          Begin the Final Battle!
        </button>

        <button
          onClick={onBack}
          className="mt-6 text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          ← Back to Grounds
        </button>
      </div>
    );
  }

  if (phase === 'results') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in">
        {/* Winner Trophy */}
        <div className="relative mb-8">
          <Trophy className="w-24 h-24 text-primary animate-pulse" />
          <Crown className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 text-yellow-500" />
        </div>

        <h1 className="font-heading text-4xl md:text-5xl text-primary mb-4 text-center"
          style={{ textShadow: '0 0 30px hsl(var(--primary) / 0.6)' }}>
          {winner?.house === playerHouse ? 'VICTORY!' : 'Tournament Complete'}
        </h1>

        <p className="font-body text-2xl text-foreground mb-8">
          Winner: <span className="font-bold text-stroke-white" style={{ color: HOUSE_INFO[winner?.house || 'gryffindor'].colors[0] }}>
            {winner?.name}
          </span> ({winner?.house})
        </p>

        {/* Final Rankings */}
        <div className="w-full max-w-lg space-y-3 mb-8">
          {rankedPlayers.map((p, index) => (
            <div 
              key={p.id}
              className={`flex items-center gap-4 p-4 rounded-xl ${
                index === 0 ? 'bg-primary/30 border-2 border-primary' : 'bg-card/50 border border-border'
              }`}
            >
              <span className="font-heading text-2xl font-bold text-primary">
                #{index + 1}
              </span>
              <img
                src={HOUSE_LOGOS[p.house]}
                alt={p.house}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <span className="font-heading font-bold text-stroke-white" style={{ color: HOUSE_INFO[p.house].colors[0] }}>
                  {p.name}
                </span>
                {p.house === playerHouse && <span className="ml-2 text-sm text-primary">(You)</span>}
              </div>
              <div className="text-right">
                <div className="font-body text-sm text-foreground">{p.wpm} WPM</div>
                <div className="font-body text-xs text-muted-foreground">{p.accuracy}% Acc</div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleFinish}
          className="px-12 py-4 rounded-lg text-xl font-bold bg-primary text-primary-foreground"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="font-heading text-2xl md:text-3xl text-primary">
          Quidditch Finals - Type to Win!
        </h2>
      </div>

      {/* Progress Bars for all players */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {rankedPlayers.map((p, index) => (
          <div 
            key={p.id}
            className={`p-3 rounded-lg ${p.house === playerHouse ? 'bg-primary/20 border-2 border-primary' : 'bg-card/30 border border-border'}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="font-heading text-lg font-bold text-primary">#{index + 1}</span>
              <img src={HOUSE_LOGOS[p.house]} alt={p.house} className="w-8 h-8 rounded-full object-cover" />
              <span className="font-body text-sm font-bold text-stroke-white truncate" style={{ color: HOUSE_INFO[p.house].colors[0] }}>
                {p.house === playerHouse ? 'You' : p.name.split(' ')[0]}
              </span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-200 rounded-full"
                style={{ 
                  width: `${p.progress}%`, 
                  backgroundColor: HOUSE_INFO[p.house].colors[0] 
                }}
              />
            </div>
            <div className="flex justify-between mt-1 text-xs text-muted-foreground">
              <span>{p.wpm} WPM</span>
              <span>{Math.round(p.progress)}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Typing Area */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
        <div className="w-full p-6 bg-card/50 rounded-xl border border-border backdrop-blur-sm">
          <p className="font-body text-lg md:text-xl leading-relaxed">
            {text.split('').map((char, index) => {
              let color = 'text-muted-foreground';
              if (index < typedText.length) {
                color = typedText[index] === char ? 'text-green-500' : 'text-destructive';
              } else if (index === typedText.length) {
                color = 'text-primary bg-primary/20 px-0.5';
              }
              return (
                <span key={index} className={color}>
                  {char}
                </span>
              );
            })}
          </p>
        </div>

        <p className="mt-4 text-muted-foreground font-body text-sm">
          Start typing the text above to race against the champions!
        </p>
      </div>
    </div>
  );
}
