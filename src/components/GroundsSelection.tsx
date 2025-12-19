import { useState } from 'react';
import { House, HOUSE_INFO, HOUSES } from '@/types/game';
import { HouseEmblem } from './HouseEmblem';
import { Lock } from 'lucide-react';

interface GroundsSelectionProps {
  playerHouse: House;
  completedLevels: House[];
  totalScore: number;
  onSelectGround: (house: House) => void;
  onBack: () => void;
}

const UNLOCK_POINTS_REQUIRED = 50;

export function GroundsSelection({ playerHouse, completedLevels, totalScore, onSelectGround, onBack }: GroundsSelectionProps) {
  const [selectedGround, setSelectedGround] = useState<House | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const isUnlocked = (house: House) => {
    // Player's own house is always unlocked
    if (house === playerHouse) return true;
    // Other grounds require 50 points to unlock
    return totalScore >= UNLOCK_POINTS_REQUIRED;
  };

  const handleSelectGround = (house: House) => {
    if (!isUnlocked(house)) return;
    
    setSelectedGround(house);
    setIsExiting(true);
    
    setTimeout(() => {
      onSelectGround(house);
    }, 600);
  };

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      onBack();
    }, 600);
  };

  // Reorder houses to put player's house first
  const orderedHouses = [playerHouse, ...HOUSES.filter(h => h !== playerHouse)];

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-8 pt-20 ${isExiting ? 'animate-scale-out' : 'animate-scale-in'}`}>
      <h2 className="font-heading text-4xl md:text-5xl text-primary text-shadow-glow text-center mb-4">
        The Tournament Grounds
      </h2>
      <p className="text-muted-foreground font-body text-xl text-center mb-4">
        Choose your battleground
      </p>
      
      {/* Points Info */}
      <div className="mb-8 text-center">
        <p className="text-foreground font-body">
          Your Score: <span className="text-primary font-heading text-2xl">{Math.round(totalScore)}</span> points
        </p>
        {totalScore < UNLOCK_POINTS_REQUIRED && (
          <p className="text-muted-foreground text-sm font-body mt-1">
            Score {UNLOCK_POINTS_REQUIRED} points to unlock other house grounds
          </p>
        )}
      </div>

      {/* Grounds Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl">
        {orderedHouses.map((house) => {
          const info = HOUSE_INFO[house];
          const unlocked = isUnlocked(house);
          const completed = completedLevels.includes(house);
          const isPlayerHouse = house === playerHouse;

          return (
            <button
              key={house}
              onClick={() => handleSelectGround(house)}
              disabled={!unlocked}
              className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                unlocked
                  ? 'hover:scale-105 cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              } ${
                selectedGround === house ? 'ring-4 ring-primary scale-105' : ''
              } ${
                completed ? 'bg-primary/10' : 'bg-card/50'
              }`}
              style={{
                borderColor: unlocked ? info.colors[0] : 'hsl(var(--border))',
                boxShadow: unlocked ? `0 0 20px ${info.colors[0]}30` : 'none',
              }}
            >
              {/* Lock Overlay */}
              {!unlocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 rounded-xl z-10">
                  <Lock className="w-10 h-10 text-muted-foreground mb-2" />
                  <span className="text-xs text-muted-foreground font-body">Need {UNLOCK_POINTS_REQUIRED} pts</span>
                </div>
              )}

              {/* Completed Badge */}
              {completed && (
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10">
                  <span className="text-primary-foreground text-lg">✓</span>
                </div>
              )}

              {/* Player House Badge */}
              {isPlayerHouse && (
                <div className="absolute -top-2 -left-2 px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs font-heading z-10">
                  YOUR HOUSE
                </div>
              )}

              <div className="flex flex-col items-center">
                <HouseEmblem house={house} size="md" />
                <h3
                  className="mt-4 font-heading text-lg font-bold text-stroke-white"
                  style={{ color: unlocked ? info.colors[0] : 'hsl(var(--muted-foreground))' }}
                >
                  {info.name}
                </h3>
                <p className="mt-1 text-muted-foreground text-sm font-body">
                  {info.trait}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Progress */}
      <div className="mt-12 text-center">
        <p className="text-muted-foreground font-body">
          Completed: {completedLevels.length} / {HOUSES.length} grounds
        </p>
      </div>

      {/* Back Button */}
      <button
        onClick={handleBack}
        className="mt-8 px-8 py-3 text-muted-foreground hover:text-foreground transition-colors font-body"
      >
        ← Return to Great Hall
      </button>
    </div>
  );
}
