"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, ShieldAlert, KeyRound } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (!email || !password) {
      setError('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Successful login
        router.push('/admin');
        router.refresh();
      } else {
        setError(result.error || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('A connection error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] dark:bg-[#1A120B] flex items-center justify-center p-4 font-sans text-foreground relative overflow-hidden">
      {/* Premium background blur highlights */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_65%)] pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-8">
        
        {/* Header/Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-accent font-serif font-black text-2xl tracking-tight">
            <svg className="w-6 h-6" viewBox="0 0 48 48" fill="none">
              <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
              <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
              <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Fiji Dental Care</span>
          </div>
          
          <h1 className="text-3xl font-extrabold text-[#4A3428] dark:text-[#E7D8C9] font-serif tracking-tight pt-1">
            CRM Portal Access
          </h1>
          <p className="text-xs text-muted-foreground tracking-wide max-w-xs mx-auto">
            Authorized administrator credentials required to manage clinical appointments and contact enquiries.
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-[#F8F3EB]/70 dark:bg-[#2D2118]/45 border border-border/80 dark:border-white/5 p-8 rounded-[32px] shadow-2xl backdrop-blur-xl space-y-6">
          
          {error && (
            <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-start gap-2.5 animate-shake">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="font-semibold leading-relaxed">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-bold text-foreground/80 uppercase tracking-wider">
                Admin Email *
              </label>
              <input
                id="email"
                type="email"
                placeholder="admin@fijidentalcare.in"
                className="w-full px-4 py-3 rounded-2xl border border-border dark:border-white/5 bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all font-sans"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-xs font-bold text-foreground/80 uppercase tracking-wider">
                  Password *
                </label>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-2xl border border-border dark:border-white/5 bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all font-sans"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2.5 pt-1.5">
              <input
                id="remember"
                type="checkbox"
                className="w-4.5 h-4.5 rounded-lg border-border text-accent focus:ring-accent accent-accent"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
              />
              <label htmlFor="remember" className="text-xs text-muted-foreground font-semibold cursor-pointer select-none">
                Remember this session
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="premium"
              className="w-full bg-[#4A3428] hover:bg-[#6B4F3F] text-white font-bold py-3.5 rounded-2xl shadow-lg border border-[#C9A66B]/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer btn-magnetic mt-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Secure Login</span>
                </>
              )}
            </Button>

          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-muted-foreground/60 select-none">
          Fiji Dental Care CRM © 2026. Cryptographically protected administration portal.
        </p>

      </div>
    </div>
  );
}
