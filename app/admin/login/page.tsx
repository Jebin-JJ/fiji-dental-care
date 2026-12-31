"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, AlertCircle, LogIn } from 'lucide-react';
import { Button, Field, Input } from '@/components/admin/ui';

/** Only allow redirects back into the admin, never to another site. */
function safeNext(): string {
  if (typeof window === 'undefined') return '/admin';
  const next = new URLSearchParams(window.location.search).get('next') || '';
  return next.startsWith('/admin') && !next.startsWith('/admin/login') && !next.startsWith('//') ? next : '/admin';
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.success) {
        router.push(safeNext());
        router.refresh();
        return;
      }
      setError(result.error || 'Sign-in failed. Please try again.');
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1fr_1.1fr] bg-[#F8F3EA]">
      {/* Brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-[#24160F] text-[#E9DCC8] p-12">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-lg bg-[#FFF8ED] flex items-center justify-center overflow-hidden">
            <Image src="/images/fiji_logo.webp" alt="" width={34} height={34} className="object-contain" />
          </span>
          <span className="font-serif text-lg text-[#FFF8ED]">FiJi Dental Care</span>
        </div>
        <div className="max-w-sm">
          <p className="font-serif text-[2.25rem] leading-[1.15] text-[#FFF8ED]">Clinic admin</p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#CDB99E]">
            Appointments, patient enquiries, the blog and website content, all in one place.
          </p>
        </div>
        <p className="text-sm text-[#9C8670]">Hosur · For clinic staff only</p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <span className="w-10 h-10 rounded-lg bg-[#2B1A12] flex items-center justify-center overflow-hidden">
              <Image src="/images/fiji_logo.webp" alt="" width={30} height={30} className="object-contain" />
            </span>
            <span className="font-serif text-lg text-[#2B1A12]">FiJi Dental Care</span>
          </div>

          <h1 className="font-serif text-[1.75rem] text-[#2B1A12]">Sign in</h1>
          <p className="mt-1 text-[15px] text-[#76685C]">Use your clinic admin email and password.</p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4" noValidate>
            <Field label="Email" htmlFor="login-email">
              <Input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                autoFocus
                required
              />
            </Field>
            <Field label="Password" htmlFor="login-password">
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-[#76685C] hover:text-[#2B1A12] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </Field>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-[#F0CBC6] bg-[#FBEDEB] px-3 py-2.5 text-sm text-[#A33636]">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden /> {error}
              </div>
            )}

            <Button type="submit" size="lg" className="w-full" loading={submitting}>
              {!submitting && <LogIn className="w-4 h-4" />} {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-[13px] text-[#76685C]">
            Forgotten your password? Ask whoever manages the website to reset it for you.
          </p>
        </div>
      </div>
    </div>
  );
}
