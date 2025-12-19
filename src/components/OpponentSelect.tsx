import { useState } from 'react';
import { House, HOUSE_INFO, OPPONENTS, Player } from '@/types/game';
import { HouseEmblem } from './HouseEmblem';
import { User } from 'lucide-react';

interface OpponentSelectProps {
  selectedHouse: House;
  onSelectOpponent: (opponent: Player) => void;
  onBack: () => void;
}

export function OpponentSelect({ selectedHouse, onSelectOpponent, onBack }: OpponentSelectProps) {
  const [selectedOpponent, setSelectedOpponent] = useState<Player | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const info = HOUSE_INFO[selectedHouse];
  const opponents = OPPONENTS[selectedHouse];

  const handleSelect = (opponent: Player) => {
    setSelectedOpponent(opponent);
    setIsExiting(true);
    
    setTimeout(() => {
      onSelectOpponent(opponent);
    }, 600);
  };

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      onBack();
    }, 600);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-8 ${isExiting ? 'animate-scale-out' : 'animate-scale-in'}`}>
      {/* House Header */}
      <div className="flex items-center gap-4 mb-8">
        <HouseEmblem house={selectedHouse} size="md" />
        <div>
          <h2
            className="font-heading text-3xl md:text-4xl"
            style={{ color: info.colors[0], textShadow: `0 0 20px ${info.colors[0]}` }}
          >
            {info.name} Grounds
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            Choose your opponent
          </p>
        </div>
      </div>

      {/* Opponents */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full">
        {opponents.map((opponent, index) => (
          <button
            key={opponent.id}
            onClick={() => handleSelect(opponent)}
            className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 bg-card/50 ${
              selectedOpponent?.id === opponent.id ? 'ring-4 ring-primary scale-105' : ''
            }`}
            style={{
              borderColor: info.colors[0],
              boxShadow: `0 0 20px ${info.colors[0]}20`,
              animationDelay: `${index * 100}ms`,
            }}
          >
            <div className="flex flex-col items-center">
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
                style={{
                  background: `linear-gradient(135deg, ${info.colors[0]}, ${info.colors[1]})`,
                }}
              >
                <User className="w-10 h-10 text-foreground" />
              </div>

              {/* Name */}
              <h3 className="font-heading text-xl text-foreground mb-2">
                {opponent.name}
              </h3>

              {/* Difficulty Indicator */}
              <div className="flex gap-1">
                {Array.from({ length: 3 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i <= index ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2 text-muted-foreground text-sm font-body">
                {index === 0 ? 'Easy' : index === 1 ? 'Medium' : 'Hard'}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Back Button */}
      <button
        onClick={handleBack}
        className="mt-12 px-8 py-3 text-muted-foreground hover:text-foreground transition-colors font-body"
      >
        ← Back to Grounds
      </button>
    </div>
  );
}
