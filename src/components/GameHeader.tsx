import wizardLogo from '@/assets/wizard-logo.png';
import witchLogo from '@/assets/witch-logo.jpg';

interface GameHeaderProps {
  wizardCount: number;
  witchCount: number;
}

export function GameHeader({ wizardCount, witchCount }: GameHeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4">
      {/* Wizard Count - Top Left */}
      <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-lg border border-border">
        <img src={wizardLogo} alt="Wizard" className="w-8 h-8 rounded-full object-cover" />
        <span className="font-heading text-sm text-foreground">
          Wizards: <span className="text-primary font-bold">{wizardCount}</span>
        </span>
      </div>

      {/* Witch Count - Top Right */}
      <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-lg border border-border">
        <img src={witchLogo} alt="Witch" className="w-8 h-8 rounded-full object-cover" />
        <span className="font-heading text-sm text-foreground">
          Witches: <span className="text-primary font-bold">{witchCount}</span>
        </span>
      </div>
    </div>
  );
}
