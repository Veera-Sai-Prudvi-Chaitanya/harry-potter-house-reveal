import { House, HOUSE_INFO, Player, TypingStats } from '@/types/game';
import { HouseEmblem } from './HouseEmblem';
import { Trophy, Target, Zap, Clock } from 'lucide-react';

interface ResultsScreenProps {
  playerHouse: House;
  opponent: Player;
  stats: TypingStats;
  won: boolean;
  onContinue: () => void;
}

export function ResultsScreen({ playerHouse, opponent, stats, won, onContinue }: ResultsScreenProps) {
  const playerInfo = HOUSE_INFO[playerHouse];
  const opponentInfo = HOUSE_INFO[opponent.house];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in">
      {/* Result Banner */}
      <div className={`mb-8 p-6 rounded-full ${won ? 'bg-primary/20' : 'bg-destructive/20'}`}>
        <Trophy
          className={`w-20 h-20 ${won ? 'text-primary' : 'text-muted-foreground'}`}
          style={{ filter: won ? `drop-shadow(0 0 20px ${playerInfo.colors[0]})` : 'none' }}
        />
      </div>

      {/* Title */}
      <h1
        className={`font-heading text-5xl md:text-6xl text-center mb-4 ${
          won ? 'text-primary text-shadow-glow' : 'text-muted-foreground'
        }`}
      >
        {won ? 'VICTORY!' : 'Defeat'}
      </h1>

      <p className="text-foreground/80 font-body text-xl text-center mb-12">
        {won
          ? `You have brought honor to ${playerInfo.name}!`
          : `${opponent.name} proved too swift this time.`}
      </p>

      {/* Match Summary */}
      <div className="flex items-center gap-8 mb-12">
        <div className="text-center">
          <HouseEmblem house={playerHouse} size="md" />
          <p className="mt-2 font-heading font-bold text-stroke-white" style={{ color: playerInfo.colors[0] }}>
            You
          </p>
        </div>

        <div className="font-heading text-4xl text-primary">VS</div>

        <div className="text-center">
          <HouseEmblem house={opponent.house} size="md" />
          <p className="mt-2 font-heading font-bold text-stroke-white" style={{ color: opponentInfo.colors[0] }}>
            {opponent.name}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl w-full mb-12">
        <div className="p-6 rounded-xl bg-card/50 border border-border text-center">
          <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="font-heading text-3xl text-foreground">{stats.wpm}</p>
          <p className="text-muted-foreground text-sm font-body">WPM</p>
        </div>

        <div className="p-6 rounded-xl bg-card/50 border border-border text-center">
          <Target className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="font-heading text-3xl text-foreground">{stats.accuracy}%</p>
          <p className="text-muted-foreground text-sm font-body">Accuracy</p>
        </div>

        <div className="p-6 rounded-xl bg-card/50 border border-border text-center">
          <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="font-heading text-3xl text-foreground">
            {Math.round(stats.timeElapsed / 1000)}s
          </p>
          <p className="text-muted-foreground text-sm font-body">Time</p>
        </div>

        <div className="p-6 rounded-xl bg-card/50 border border-border text-center">
          <span className="text-3xl mb-2 block">🎯</span>
          <p className="font-heading text-3xl text-foreground">
            {stats.correctChars}/{stats.totalChars}
          </p>
          <p className="text-muted-foreground text-sm font-body">Correct</p>
        </div>
      </div>

      {/* Continue Button */}
      <button
        onClick={onContinue}
        className="px-12 py-4 magical-button rounded-lg text-xl"
      >
        <span className="relative z-10 text-primary">
          {won ? 'Continue Tournament' : 'Try Again'}
        </span>
      </button>
    </div>
  );
}
