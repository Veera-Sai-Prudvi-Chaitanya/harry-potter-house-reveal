import wizardLogo from '@/assets/wizard-logo.png';
import witchLogo from '@/assets/witch-logo.jpg';

interface GenderSelectProps {
  onSelectGender: (gender: 'male' | 'female') => void;
}

export function GenderSelect({ onSelectGender }: GenderSelectProps) {
  const handleSelect = (gender: 'male' | 'female') => {
    onSelectGender(gender);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 pt-24 animate-fade-in relative overflow-hidden">
      {/* Magical floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <h2 className="font-heading text-3xl md:text-4xl text-primary text-shadow-glow text-center mb-4">
        Are you a Wizard or Witch?
      </h2>
      <p className="text-muted-foreground font-body text-xl text-center mb-12">
        Tap to select your identity
      </p>

      <div className="flex gap-8 mb-12">
        {/* Wizard Option */}
        <button
          onClick={() => handleSelect('male')}
          className="flex flex-col items-center gap-4 p-8 rounded-xl border-2 transition-all duration-300 border-border bg-card/50 hover:border-primary hover:bg-primary/20 hover:scale-105 group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <img 
              src={wizardLogo} 
              alt="Wizard" 
              className="w-32 h-32 rounded-full object-cover border-2 border-primary/50 relative z-10 transition-all duration-300 group-hover:border-primary"
              style={{ boxShadow: '0 0 20px hsl(var(--primary) / 0.3)' }}
            />
          </div>
          <span className="font-heading text-2xl text-foreground">Wizard</span>
          <span className="font-body text-sm text-muted-foreground">(Male)</span>
        </button>

        {/* Witch Option */}
        <button
          onClick={() => handleSelect('female')}
          className="flex flex-col items-center gap-4 p-8 rounded-xl border-2 transition-all duration-300 border-border bg-card/50 hover:border-primary hover:bg-primary/20 hover:scale-105 group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <img 
              src={witchLogo} 
              alt="Witch" 
              className="w-32 h-32 rounded-full object-cover border-2 border-primary/50 relative z-10 transition-all duration-300 group-hover:border-primary"
              style={{ boxShadow: '0 0 20px hsl(var(--primary) / 0.3)' }}
            />
          </div>
          <span className="font-heading text-2xl text-foreground">Witch</span>
          <span className="font-body text-sm text-muted-foreground">(Female)</span>
        </button>
      </div>
    </div>
  );
}
