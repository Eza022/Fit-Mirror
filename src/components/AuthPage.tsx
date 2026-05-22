import { useState, FormEvent } from 'react';
import { Sparkles, Mail, Lock, User, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
  onAuthSuccess: (user: any) => void;
  setView: (view: string) => void;
}

export default function AuthPage({ initialMode = 'login', onAuthSuccess, setView }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password || (mode === 'register' && !name)) {
      setErrorCode('Please fill in all required inputs.');
      return;
    }

    setIsLoading(true);
    setErrorCode(null);

    const apiEndpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const payload = mode === 'register' ? { name, email, password } : { email, password };

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authenication failed');
      }

      onAuthSuccess(data.user);
      // Immediately steer user into the active Try-on Studio workspace
      setView('studio');
    } catch (e: any) {
      console.error('Auth error:', e);
      setErrorCode(e.message || 'Server connection timed out. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12" id="auth-panel">
      <div className="w-full max-w-sm space-y-8">
        
        {/* Brand visual header */}
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F0EC] border border-[#E5E1DA] text-black shadow-sm">
            <Sparkles className="h-6 w-6 animate-pulse text-black" />
          </div>
          <h2 className="text-2xl font-serif font-black tracking-tight text-[#1A1A1A] uppercase">
            {mode === 'login' ? 'Welcome Back' : 'Create Profile'}
          </h2>
          <p className="text-xs text-[#9D9689] font-medium leading-relaxed max-w-xs mx-auto">
            {mode === 'login' 
              ? 'Sign in to access your customized poses and generated studio lookbooks.' 
              : 'Join today to select outfits, upload custom posture frames, and unlock AI try-ons.'}
          </p>
        </div>

        {/* Floating card */}
        <div className="rounded-3xl border border-[#E5E1DA] bg-white p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-black" />

          {errorCode && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-650 font-sans" id="auth-error">
              {errorCode}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" id="auth-submit-form">
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label className="text-xs font-serif font-bold uppercase tracking-wider text-[#9D9689]">Your Name</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#9D9689]">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Phumeza Sithukuza"
                    className="w-full rounded-full border border-[#E5E1DA] bg-white p-3.5 pl-10 text-xs text-[#1A1A1A] placeholder-[#9D9689]/70 focus:border-black focus:ring-1 focus:ring-black focus:outline-none font-sans"
                    id="input-auth-name"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-serif font-bold uppercase tracking-wider text-[#9D9689]">Email Address</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#9D9689]">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full rounded-full border border-[#E5E1DA] bg-white p-3.5 pl-10 text-xs text-[#1A1A1A] placeholder-[#9D9689]/70 focus:border-black focus:ring-1 focus:ring-black focus:outline-none font-sans"
                  id="input-auth-email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-serif font-bold uppercase tracking-wider text-[#9D9689]">Password</label>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#9D9689]">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-full border border-[#E5E1DA] bg-white p-3.5 pl-10 text-xs text-[#1A1A1A] placeholder-[#9D9689]/70 focus:border-black focus:ring-1 focus:ring-black focus:outline-none font-sans"
                  id="input-auth-password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full flex items-center justify-center space-x-2 rounded-full bg-black text-white p-3.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-98 disabled:opacity-50 transition-all shadow-sm cursor-pointer font-serif"
              id="btn-auth-submit"
            >
              <span>{isLoading ? 'Processing Access...' : mode === 'login' ? 'Sign In' : 'Agree & Create'}</span>
              {!isLoading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Toggle button footer */}
          <div className="mt-6 flex justify-center text-xs">
            <span className="text-[#9D9689] font-medium">
              {mode === 'login' ? "New to FitMirror? " : "Already have an account? "}
            </span>
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="ml-1.5 font-bold text-black hover:underline decoration-neutral-300 underline-offset-4"
              id="btn-toggle-auth-mode"
            >
              {mode === 'login' ? 'Create Profile' : 'Sign In'}
            </button>
          </div>

        </div>

        {/* Demo hints */}
        <div className="rounded-2xl border border-[#E5E1DA] bg-white p-4 text-center text-[10px] font-mono text-[#9D9689] shadow-sm">
          🔑 <span className="text-black font-bold">Sandbox Trial Mode:</span> You are pre-authorized! Any credentials will sign you in instantly, loading pre-saved outfits.
        </div>

      </div>
    </div>
  );
}
