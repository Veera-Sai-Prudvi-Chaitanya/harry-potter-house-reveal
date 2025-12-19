import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Lock, Eye, EyeOff } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: () => void;
  onBack: () => void;
}

const ADMIN_PASSWORD = 'DYKWITPTUTIALOHOMORA!';

export function AdminLogin({ onSuccess, onBack }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError('Incorrect password. The spell did not work.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 animate-fade-in">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/50 border-2 border-primary/50 mb-4">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-heading text-3xl text-primary text-shadow-glow">
            Restricted Section
          </h2>
          <p className="mt-2 text-muted-foreground font-body">
            Speak the password to proceed
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className={`relative ${shake ? 'animate-shake' : ''}`}>
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter the magical password..."
              className="w-full h-14 pl-4 pr-12 text-lg bg-card border-border focus:border-primary font-body"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && (
            <p className="text-destructive text-center font-body animate-fade-in">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-4 magical-button rounded-lg text-lg"
          >
            <span className="relative z-10 text-primary">Cast the Spell!</span>
          </button>
        </form>

        {/* Back Button */}
        <button
          onClick={onBack}
          className="mt-8 w-full py-3 text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          ← Return to the Entrance
        </button>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
