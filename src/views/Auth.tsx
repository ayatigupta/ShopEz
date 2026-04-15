import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/UI';

interface AuthViewProps {
  mode: 'login' | 'signup';
  onAuthSuccess: (user: any) => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
  key?: string;
}

export const AuthView = ({ mode, onAuthSuccess, onSwitchMode }: AuthViewProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@shopez.com' && password === 'admin123') {
        onAuthSuccess({ id: 'admin-1', email, name: 'Admin User', role: 'admin' });
      } else if (email.includes('@') && password.length >= 6) {
        onAuthSuccess({ id: 'user-1', email, name: name || 'Demo User', role: 'user' });
      } else {
        setError('Invalid credentials. Try admin@shopez.com / admin123');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-retro shopez-border shopez-shadow space-y-10"
      >
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-serif font-black text-shopez-text leading-none">
            {mode === 'login' ? 'welcome <br /> back' : 'join <br /> shopez'}
          </h1>
          <p className="text-shopez-secondary lowercase">
            {mode === 'login' ? 'login to your space-age account' : 'create an account to start exploring'}
          </p>
        </div>

        {error && (
          <div className="bg-shopez-danger/10 text-shopez-danger p-4 rounded-2xl flex items-start gap-3 text-xs font-bold lowercase">
            <AlertCircle size={18} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'signup' && (
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary ml-4">full name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 rounded-full bg-shopez-bg shopez-border focus:ring-2 focus:ring-shopez-primary text-sm outline-none lowercase"
                  placeholder="john doe"
                />
                <User className="absolute left-4 top-4 text-shopez-secondary" size={18} />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary ml-4">email address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-full bg-shopez-bg shopez-border focus:ring-2 focus:ring-shopez-primary text-sm outline-none lowercase"
                placeholder="name@example.com"
              />
              <Mail className="absolute left-4 top-4 text-shopez-secondary" size={18} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-shopez-secondary ml-4">password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-full bg-shopez-bg shopez-border focus:ring-2 focus:ring-shopez-primary text-sm outline-none lowercase"
                placeholder="••••••••"
              />
              <Lock className="absolute left-4 top-4 text-shopez-secondary" size={18} />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full py-5 text-lg"
            disabled={isLoading}
          >
            {isLoading ? 'processing...' : mode === 'login' ? 'login' : 'create account'}
          </Button>
        </form>

        <div className="text-center pt-6 border-t shopez-border">
          <p className="text-sm text-shopez-secondary lowercase">
            {mode === 'login' ? "don't have an account?" : "already have an account?"}
            <button 
              onClick={() => onSwitchMode(mode === 'login' ? 'signup' : 'login')}
              className="ml-2 text-shopez-primary font-black hover:underline"
            >
              {mode === 'login' ? 'sign up' : 'login'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
