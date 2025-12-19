import { useState, useCallback, useEffect } from 'react';
import { MagicalBackground } from '@/components/MagicalBackground';
import { IntroScreen } from '@/components/IntroScreen';
import { WelcomeAnimation } from '@/components/WelcomeAnimation';
import { GenderSelect } from '@/components/GenderSelect';
import { WelcomeGreeting } from '@/components/WelcomeGreeting';
import { FortuneTyping } from '@/components/FortuneTyping';
import { HouseReveal } from '@/components/HouseReveal';
import { GroundsSelection } from '@/components/GroundsSelection';
import { OpponentSelect } from '@/components/OpponentSelect';
import { TypingArena } from '@/components/TypingArena';
import { QuidditchBattle } from '@/components/QuidditchBattle';
import { ResultsScreen } from '@/components/ResultsScreen';
import { FeedbackScreen } from '@/components/FeedbackScreen';
import { GameHeader } from '@/components/GameHeader';
import { RefreshProtection } from '@/components/RefreshProtection';
import { GameState, House, Player, TypingStats, HouseCounts, Gender } from '@/types/game';

const initialGameState: GameState = {
  phase: 'intro',
  playerHouse: null,
  playerGender: null,
  playerName: 'Wizard',
  opponent: null,
  currentLevel: 1,
  totalLevels: 4,
  score: 0,
  accuracy: 0,
  wpm: 0,
  completedLevels: [],
};

const initialHouseCounts: HouseCounts = {
  gryffindor: 0,
  slytherin: 0,
  hufflepuff: 0,
  ravenclaw: 0,
};

export default function Index() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [selectedGround, setSelectedGround] = useState<House | null>(null);
  const [lastStats, setLastStats] = useState<TypingStats | null>(null);
  const [lastWon, setLastWon] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Counts
  const [wizardCount, setWizardCount] = useState(0);
  const [witchCount, setWitchCount] = useState(0);
  const [houseCounts, setHouseCounts] = useState<HouseCounts>(initialHouseCounts);
  
  // Refresh protection
  const [showRefreshModal, setShowRefreshModal] = useState(false);

  // Detect page refresh attempt
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Only prompt if game has started (counts > 0)
      if (wizardCount > 0 || witchCount > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [wizardCount, witchCount]);

  const transition = useCallback((newPhase: GameState['phase']) => {
    // Immediate transition without flicker
    setGameState(prev => ({ ...prev, phase: newPhase }));
  }, []);

  const handleIntroComplete = () => {
    transition('welcome');
  };

  const handleWelcomeComplete = () => {
    transition('gender');
  };

  const handleGenderSelect = (gender: Gender) => {
    setGameState(prev => ({ ...prev, playerGender: gender }));
    transition('greeting');
  };

  const handleGreetingComplete = () => {
    transition('fortune');
  };

  const handleHouseRevealed = (house: House) => {
    setGameState(prev => ({ ...prev, playerHouse: house }));
    
    // Increment gender count
    if (gameState.playerGender === 'male') {
      setWizardCount(prev => prev + 1);
    } else {
      setWitchCount(prev => prev + 1);
    }
    
    // Increment house count
    setHouseCounts(prev => ({
      ...prev,
      [house]: prev[house] + 1,
    }));
    
    transition('house-reveal');
  };

  const handleHouseRevealContinue = () => transition('grounds');
  
  const handleGoBackToIntro = () => {
    // Reset current player state but keep counts
    setGameState({
      ...initialGameState,
      phase: 'intro',
    });
    setSelectedGround(null);
    setLastStats(null);
    setLastWon(false);
  };

  const handleSelectGround = (house: House) => {
    setSelectedGround(house);
    
    // Check if all 4 grounds completed - trigger Quidditch Finals
    if (gameState.completedLevels.length >= 3) {
      transition('tournament');
    } else {
      transition('opponent-select');
    }
  };

  const handleSelectOpponent = (opponent: Player) => {
    setGameState(prev => ({ ...prev, opponent }));
    transition('typing');
  };

  const handleTypingComplete = (stats: TypingStats, won: boolean, points: number) => {
    setLastStats(stats);
    setLastWon(won);
    
    if (won && selectedGround && !gameState.completedLevels.includes(selectedGround)) {
      setGameState(prev => ({
        ...prev,
        completedLevels: [...prev.completedLevels, selectedGround],
        score: prev.score + points,
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        score: prev.score + points,
      }));
    }
    
    transition('results');
  };

  const handleQuidditchComplete = (won: boolean, stats: TypingStats) => {
    setLastStats(stats);
    setLastWon(won);
    transition('feedback');
  };

  const handleResultsContinue = () => {
    if (gameState.completedLevels.length >= 3 && lastWon) {
      transition('tournament');
    } else {
      transition('grounds');
    }
  };

  const handleBackToHome = () => {
    transition('feedback');
  };

  const handleFeedbackSubmit = () => {
    // Reset player state but keep counts
    setGameState({
      ...initialGameState,
      phase: 'intro',
    });
    setSelectedGround(null);
    setLastStats(null);
    setLastWon(false);
  };

  const handleRefreshRequest = () => {
    setShowRefreshModal(true);
  };

  const handleConfirmRefresh = () => {
    // Reset everything including counts
    setWizardCount(0);
    setWitchCount(0);
    setHouseCounts(initialHouseCounts);
    setGameState(initialGameState);
    setSelectedGround(null);
    setLastStats(null);
    setLastWon(false);
    setShowRefreshModal(false);
  };

  const handleCancelRefresh = () => {
    setShowRefreshModal(false);
  };

  const handleBackToGrounds = () => transition('grounds');

  // Show header only during active game phases
  const showHeader = !['intro', 'welcome'].includes(gameState.phase);

  return (
    <div className="min-h-screen relative">
      <MagicalBackground />
      
      {showHeader && (
        <GameHeader 
          wizardCount={wizardCount} 
          witchCount={witchCount}
        />
      )}
      
      {/* Refresh Protection Modal */}
      {showRefreshModal && (
        <RefreshProtection
          onConfirmRefresh={handleConfirmRefresh}
          onCancel={handleCancelRefresh}
        />
      )}
      
      <div className="transition-opacity duration-300 opacity-100">
        {gameState.phase === 'intro' && (
          <IntroScreen onComplete={handleIntroComplete} onRefresh={handleRefreshRequest} />
        )}

        {gameState.phase === 'welcome' && (
          <WelcomeAnimation onComplete={handleWelcomeComplete} />
        )}

        {gameState.phase === 'gender' && (
          <GenderSelect onSelectGender={handleGenderSelect} />
        )}

        {gameState.phase === 'greeting' && gameState.playerGender && (
          <WelcomeGreeting gender={gameState.playerGender} onComplete={handleGreetingComplete} />
        )}

        {gameState.phase === 'fortune' && (
          <FortuneTyping onHouseRevealed={handleHouseRevealed} onBack={() => {}} />
        )}

        {gameState.phase === 'house-reveal' && gameState.playerHouse && (
          <HouseReveal 
            house={gameState.playerHouse} 
            houseCounts={houseCounts}
            onContinue={handleHouseRevealContinue} 
            onGoBack={handleGoBackToIntro}
          />
        )}

        {gameState.phase === 'grounds' && gameState.playerHouse && (
          <GroundsSelection
            playerHouse={gameState.playerHouse}
            completedLevels={gameState.completedLevels}
            totalScore={gameState.score}
            onSelectGround={handleSelectGround}
            onBack={handleBackToHome}
          />
        )}

        {gameState.phase === 'opponent-select' && selectedGround && (
          <OpponentSelect
            selectedHouse={selectedGround}
            onSelectOpponent={handleSelectOpponent}
            onBack={handleBackToGrounds}
          />
        )}

        {gameState.phase === 'typing' && gameState.playerHouse && gameState.opponent && (
          <TypingArena
            playerHouse={gameState.playerHouse}
            opponent={gameState.opponent}
            level={gameState.currentLevel}
            onComplete={handleTypingComplete}
            onBack={handleBackToGrounds}
          />
        )}

        {gameState.phase === 'tournament' && gameState.playerHouse && (
          <QuidditchBattle
            playerHouse={gameState.playerHouse}
            playerName={gameState.playerName}
            onComplete={handleQuidditchComplete}
            onBack={handleBackToGrounds}
          />
        )}

        {gameState.phase === 'results' && gameState.playerHouse && gameState.opponent && lastStats && (
          <ResultsScreen
            playerHouse={gameState.playerHouse}
            opponent={gameState.opponent}
            stats={lastStats}
            won={lastWon}
            onContinue={handleResultsContinue}
          />
        )}

        {gameState.phase === 'feedback' && gameState.playerHouse && (
          <FeedbackScreen
            playerHouse={gameState.playerHouse}
            totalScore={Math.round(gameState.score)}
            completedLevels={gameState.completedLevels.length}
            onSubmit={handleFeedbackSubmit}
          />
        )}
      </div>
    </div>
  );
}
