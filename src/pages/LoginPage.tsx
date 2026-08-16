import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { 
  Compass, 
  Lock, 
  Mail, 
  User as UserIcon, 
  Phone, 
  Globe, 
  ArrowRight, 
  Sparkles, 
  Eye, 
  EyeOff, 
  ShieldCheck,
  Crown
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, demoLogin, isLoading, error, clearError } = useAuthStore();
  const { addToast } = useToastStore();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('alex.wright@wanderlust.com');
  const [password, setPassword] = useState('secret123');
  const [phone, setPhone] = useState('+1 (555) 389-4920');
  const [country, setCountry] = useState('United States');
  const [rememberMe, setRememberMe] = useState(true);

  // Origin route if redirected by ProtectedRoute
  const originPath = (location.state as any)?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (isRegisterMode) {
      if (!name || !email || !password) {
        addToast('error', 'Missing Information', 'Please fill in your name, email, and password.');
        return;
      }
      const success = await register({ name, email, password, phone, country });
      if (success) {
        addToast('success', 'Welcome to Wanderlust!', 'Your member account was created with 500 bonus reward points.');
        navigate(originPath, { replace: true });
      }
    } else {
      if (!email || !password) {
        addToast('error', 'Missing Credentials', 'Please enter your email and password.');
        return;
      }
      const success = await login({ email, password, rememberMe });
      if (success) {
        addToast('success', 'Welcome Back!', 'Signed into your traveler profile.');
        navigate(originPath, { replace: true });
      }
    }
  };

  const handleDemoSignIn = (role: 'user' | 'vip') => {
    demoLogin(role);
    addToast('success', 'Demo Sign In', `Signed in as ${role === 'vip' ? 'Platinum VIP Traveler' : 'Gold Member'}.`);
    navigate(originPath, { replace: true });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden p-8 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Compass className="w-6 h-6 text-stone-950 stroke-[2.2]" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">
            {isRegisterMode ? 'Join the Wanderlust Club' : 'Sign In to Your Journey'}
          </h2>
          <p className="text-xs text-stone-400">
            {isRegisterMode 
              ? 'Unlock member-only rates, private upgrades & reward tiers.'
              : 'Access your reservations, e-tickets, and curated wishlist.'}
          </p>
        </div>

        {/* 1-Click Quick Demo Sign In Options */}
        <div className="p-3.5 bg-stone-950/80 border border-stone-800 rounded-2xl space-y-2 text-xs">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block text-center">
            Quick 1-Click Demo Accounts
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoSignIn('user')}
              className="px-3 py-2 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 rounded-xl font-semibold text-center transition-colors flex items-center justify-center gap-1.5"
            >
              <UserIcon className="w-3.5 h-3.5 text-amber-400" />
              <span>Gold Member</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemoSignIn('vip')}
              className="px-3 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 border border-amber-500/40 text-amber-300 rounded-xl font-bold text-center transition-colors flex items-center justify-center gap-1.5"
            >
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>VIP Platinum</span>
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-stone-800 w-full" />
          <span className="bg-stone-900 px-3 text-[11px] text-stone-500 uppercase tracking-wider absolute">
            Or continue with email
          </span>
        </div>

        {/* Tab switcher: Login / Register */}
        <div className="grid grid-cols-2 p-1 bg-stone-950 rounded-xl border border-stone-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setIsRegisterMode(false); clearError(); }}
            className={`py-2 rounded-lg transition-all ${
              !isRegisterMode ? 'bg-amber-500 text-stone-950 font-bold shadow' : 'text-stone-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsRegisterMode(true); clearError(); }}
            className={`py-2 rounded-lg transition-all ${
              isRegisterMode ? 'bg-amber-500 text-stone-950 font-bold shadow' : 'text-stone-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {/* Error alert if any */}
        {error && (
          <div className="p-3 bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs rounded-xl">
            {error}
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {isRegisterMode && (
            <div className="space-y-1">
              <label className="text-stone-300 font-semibold">Full Name *</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alexander Wright"
                  required
                  className="w-full bg-stone-950 border border-stone-800 text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-stone-300 font-semibold">Email Address *</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@wanderlust.com"
                required
                className="w-full bg-stone-950 border border-stone-800 text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-stone-300 font-semibold">Password *</label>
              {!isRegisterMode && (
                <button
                  type="button"
                  onClick={() => addToast('info', 'Password Reset', 'A reset link has been simulated for your email.')}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-stone-950 border border-stone-800 text-white rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {isRegisterMode && (
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-stone-300 font-semibold">Phone (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-stone-950 border border-stone-800 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-stone-300 font-semibold">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="United States"
                  className="w-full bg-stone-950 border border-stone-800 text-white rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          {!isRegisterMode && (
            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-amber-500 rounded"
              />
              <span className="text-stone-300 text-xs">Keep me signed in on this device</span>
            </label>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isLoading
                ? 'Authenticating...'
                : isRegisterMode
                ? 'Create Member Profile (+500 pts)'
                : 'Sign In to Dashboard'}
            </span>
          </button>
        </form>

        {/* Security badge */}
        <div className="pt-2 border-t border-stone-800/80 text-center text-[11px] text-stone-500 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Encrypted 256-bit SSL authentication & session protection</span>
        </div>

      </div>
    </div>
  );
};
