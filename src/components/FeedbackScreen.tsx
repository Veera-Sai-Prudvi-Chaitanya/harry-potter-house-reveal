import { useState } from 'react';
import { House, HOUSE_INFO } from '@/types/game';
import { HouseEmblem } from './HouseEmblem';
import { Star, Send } from 'lucide-react';

interface FeedbackScreenProps {
  playerHouse: House;
  totalScore: number;
  completedLevels: number;
  onSubmit: (feedback: { rating: number; comment: string }) => void;
}

export function FeedbackScreen({ playerHouse, totalScore, completedLevels, onSubmit }: FeedbackScreenProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const info = HOUSE_INFO[playerHouse];

  const handleSubmit = () => {
    if (rating === 0) return;
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmit({ rating, comment });
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-scale-in">
        <div className="text-6xl mb-8">✨</div>
        <h2 className="font-heading text-4xl text-primary text-shadow-glow text-center mb-4">
          Thank You, Wizard!
        </h2>
        <p className="text-foreground/80 font-body text-xl text-center">
          Your feedback helps improve the tournament.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in">
      {/* House Emblem */}
      <HouseEmblem house={playerHouse} size="lg" className="mb-6" />

      {/* Title */}
      <h2
        className="font-heading text-4xl md:text-5xl text-center mb-4"
        style={{ color: info.colors[0], textShadow: `0 0 20px ${info.colors[0]}` }}
      >
        Tournament Complete!
      </h2>

      {/* Stats Summary */}
      <div className="flex gap-8 mb-8">
        <div className="text-center">
          <p className="font-heading text-3xl text-primary">{completedLevels}</p>
          <p className="text-muted-foreground font-body">Grounds Conquered</p>
        </div>
        <div className="text-center">
          <p className="font-heading text-3xl text-primary">{totalScore}</p>
          <p className="text-muted-foreground font-body">Total Points</p>
        </div>
      </div>

      {/* Rating Section */}
      <div className="w-full max-w-md">
        <p className="text-center text-foreground font-body text-lg mb-4">
          How was your experience?
        </p>

        {/* Star Rating */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-10 h-10 ${
                  star <= (hoveredRating || rating)
                    ? 'text-primary fill-primary'
                    : 'text-muted-foreground'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Comment */}
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts on the tournament..."
          className="w-full h-32 p-4 rounded-xl bg-card border border-border focus:border-primary focus:outline-none font-body text-foreground resize-none"
        />

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={`w-full mt-6 py-4 rounded-lg font-heading flex items-center justify-center gap-2 transition-all ${
            rating > 0
              ? 'magical-button'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          <Send className="w-5 h-5" />
          <span className={rating > 0 ? 'text-primary' : ''}>Submit Feedback</span>
        </button>

        <p className="mt-4 text-center text-muted-foreground/60 text-sm font-body italic">
          Feedback is required to complete the tournament
        </p>
      </div>
    </div>
  );
}
