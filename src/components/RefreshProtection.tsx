import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Lock, Eye, EyeOff, RefreshCw } from 'lucide-react';

interface RefreshProtectionProps {
  onConfirmRefresh: () => void;
  onCancel: () => void;
}

const ADMIN_PASSWORD = 'DYKWITPTUTIALOHOMORA!';

export function RefreshProtection({ onConfirmRefresh, onCancel }: RefreshProtectionProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onConfirmRefresh();
    } else {
      setError('Incorrect password. Cannot refresh.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-card rounded-xl border border-border p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/20 border-2 border-destructive/50 mb-4">
            <RefreshCw className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="font-heading text-2xl text-foreground">
            Reset All Counts?
          </h2>
          <p className="mt-2 text-muted-foreground font-body text-sm">
            This will reset all wizard, witch, and house counts to zero.
            <br />
            Enter admin password to confirm.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className={`relative ${shake ? 'animate-shake' : ''}`}>
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter admin password..."
              className="w-full h-12 pl-4 pr-12 text-lg bg-background border-border focus:border-primary font-body"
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
            <p className="text-destructive text-center font-body text-sm animate-fade-in">
              {error}
            </p>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors font-body"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-lg bg-destructive text-destructive-foreground font-bold hover:bg-destructive/90 transition-colors"
            >
              Reset All
            </button>
          </div>
        </form>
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
