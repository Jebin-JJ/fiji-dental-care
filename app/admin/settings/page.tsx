"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { UserRound, KeyRound, Building2, Mail, Eye, EyeOff, Save, type LucideIcon } from 'lucide-react';
import { Button, Card, PageHeader, Field, Input, Textarea, ErrorState, Skeleton, Notice } from '@/components/admin/ui';
import { EmailSettingsPanel } from '@/components/admin/email-settings-panel';
import { adminFetch, formatDateTime } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

type Tab = 'profile' | 'password' | 'clinic' | 'email';

const TABS: { id: Tab; label: string; description: string; icon: LucideIcon }[] = [
  { id: 'clinic', label: 'Clinic details', description: 'Name, phone, email and address shown on the website', icon: Building2 },
  { id: 'email', label: 'Email notifications', description: 'SMTP server and who gets booking emails', icon: Mail },
  { id: 'profile', label: 'Your profile', description: 'Your name and sign-in email', icon: UserRound },
  { id: 'password', label: 'Password', description: 'Change your sign-in password', icon: KeyRound },
];

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>('clinic');

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t && TABS.some((x) => x.id === t)) setTab(t as Tab);
  }, []);

  const select = (t: Tab) => {
    setTab(t);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', t);
    window.history.replaceState(null, '', url);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Settings" description="Clinic details, email notifications and your admin account." />

      <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-6 items-start">
        <nav aria-label="Settings sections" className="lg:sticky lg:top-24">
          <ul className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <li key={t.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => select(t.id)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'w-full text-left flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors cursor-pointer',
                      active ? 'bg-white border border-[#E6D9C5] shadow-sm' : 'border border-transparent hover:bg-white/70',
                    )}
                  >
                    <Icon className={cn('w-4 h-4 mt-0.5 shrink-0', active ? 'text-[#8F6526]' : 'text-[#76685C]')} aria-hidden />
                    <span>
                      <span className={cn('block text-sm', active ? 'font-semibold text-[#2B1A12]' : 'font-medium text-[#49372B]')}>{t.label}</span>
                      <span className="hidden lg:block text-[13px] text-[#76685C]">{t.description}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0 max-w-3xl">
          {tab === 'clinic' && <ClinicSettings />}
          {tab === 'email' && (
            <Card className="p-5 sm:p-6">
              <EmailSettingsPanel />
            </Card>
          )}
          {tab === 'profile' && <ProfileSettings />}
          {tab === 'password' && <PasswordSettings />}
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="border-b border-[#F0E7DA] pb-4 mb-5">
        <h2 className="text-lg font-semibold font-sans text-[#2B1A12]">{title}</h2>
        <p className="text-sm text-[#76685C] mt-0.5">{description}</p>
      </div>
      {children}
    </Card>
  );
}

/* ───────────── Clinic details ───────────── */

interface SiteSettings {
  clinicName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  appointmentBtnText: string;
  updatedAt?: string;
}

function ClinicSettings() {
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState<SiteSettings | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    const res = await adminFetch<{ settings: SiteSettings }>('/api/admin/settings/site');
    if (res.ok && res.data) {
      setForm(res.data.settings);
      setSaved(res.data.settings);
    } else setError(res.error);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!form || !saved) return <Skeleton className="h-96 rounded-xl" />;

  const set = (k: keyof SiteSettings, v: string) => setForm((p) => (p ? { ...p, [k]: v } : p));
  const dirty = (Object.keys(form) as (keyof SiteSettings)[]).some((k) => k !== 'updatedAt' && form[k] !== saved[k]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);
    const res = await adminFetch<{ settings: SiteSettings }>('/api/admin/settings/site', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok && res.data) {
      setForm(res.data.settings);
      setSaved(res.data.settings);
      toast.success('Clinic details saved. The website now shows the new details.');
    } else setSaveError(res.error);
  };

  return (
    <SectionCard title="Clinic details" description="Shown in the website’s header, footer and contact sections.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Clinic name" htmlFor="s-name" required>
            <Input id="s-name" value={form.clinicName} onChange={(e) => set('clinicName', e.target.value)} maxLength={80} />
          </Field>
          <Field label="Booking button text" htmlFor="s-btn" hint="The label on “Book appointment” buttons." required>
            <Input id="s-btn" value={form.appointmentBtnText} onChange={(e) => set('appointmentBtnText', e.target.value)} maxLength={40} />
          </Field>
          <Field label="Phone number" htmlFor="s-phone" required>
            <Input id="s-phone" type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} maxLength={30} />
          </Field>
          <Field label="WhatsApp number" htmlFor="s-wa" hint="Digits only, with country code, e.g. 919442157174." required>
            <Input id="s-wa" inputMode="numeric" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} maxLength={20} />
          </Field>
          <Field label="Email address" htmlFor="s-email" className="sm:col-span-2" required>
            <Input id="s-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} maxLength={120} />
          </Field>
          <Field label="Address" htmlFor="s-addr" className="sm:col-span-2" required>
            <Textarea id="s-addr" value={form.address} onChange={(e) => set('address', e.target.value)} maxLength={300} className="min-h-[80px]" />
          </Field>
        </div>
        {saveError && <Notice tone="error">{saveError}</Notice>}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          {saved.updatedAt && <span className="text-[13px] text-[#76685C] mr-auto">Last saved {formatDateTime(saved.updatedAt)}</span>}
          {dirty && (
            <Button type="button" variant="ghost" onClick={() => setForm(saved)}>
              Discard changes
            </Button>
          )}
          <Button type="submit" loading={saving} disabled={!dirty}>
            {!saving && <Save className="w-4 h-4" />} Save clinic details
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}

/* ───────────── Profile ───────────── */

function ProfileSettings() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [original, setOriginal] = useState<{ name: string; email: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    const res = await adminFetch<{ user: { name: string; email: string } }>('/api/admin/settings');
    if (res.ok && res.data) {
      setName(res.data.user.name);
      setEmail(res.data.user.email);
      setOriginal(res.data.user);
    } else setError(res.error);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!original) return <Skeleton className="h-64 rounded-xl" />;

  const dirty = name !== original.name || email !== original.email;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);
    const res = await adminFetch<{ user: { name: string; email: string } }>('/api/admin/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });
    setSaving(false);
    if (res.ok && res.data) {
      setOriginal(res.data.user);
      setName(res.data.user.name);
      setEmail(res.data.user.email);
      window.dispatchEvent(new CustomEvent('admin-profile-updated', { detail: res.data.user }));
      toast.success('Profile saved');
    } else setSaveError(res.error);
  };

  return (
    <SectionCard title="Your profile" description="Your name appears in the admin. Your email is what you sign in with.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Name" htmlFor="p-name" required>
          <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" />
        </Field>
        <Field label="Sign-in email" htmlFor="p-email" hint="If you change this, use the new email next time you sign in." required>
          <Input id="p-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </Field>
        {saveError && <Notice tone="error">{saveError}</Notice>}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="submit" loading={saving} disabled={!dirty}>
            {!saving && <Save className="w-4 h-4" />} Save profile
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}

/* ───────────── Password ───────────── */

function PasswordSettings() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const tooShort = next.length > 0 && next.length < 8;
  const mismatch = confirm.length > 0 && confirm !== next;
  const canSubmit = current && next.length >= 8 && next === confirm;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    setSaveError(null);
    const res = await adminFetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: current, newPassword: next }),
    });
    setSaving(false);
    if (res.ok) {
      setCurrent('');
      setNext('');
      setConfirm('');
      toast.success('Password changed. Use the new password next time you sign in.');
    } else setSaveError(res.error);
  };

  const type = show ? 'text' : 'password';
  return (
    <SectionCard title="Password" description="Use at least 8 characters. A short phrase is easier to remember and harder to guess.">
      <form onSubmit={submit} className="space-y-4 max-w-md" noValidate>
        <Field label="Current password" htmlFor="pw-current" required>
          <Input id="pw-current" type={type} value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
        </Field>
        <Field label="New password" htmlFor="pw-new" error={tooShort ? 'Use at least 8 characters.' : null} required>
          <Input id="pw-new" type={type} value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
        </Field>
        <Field label="Confirm new password" htmlFor="pw-confirm" error={mismatch ? 'The passwords don’t match.' : null} required>
          <Input id="pw-confirm" type={type} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        </Field>
        <button type="button" onClick={() => setShow((s) => !s)} className="inline-flex items-center gap-1.5 text-sm text-[#8F6526] hover:underline cursor-pointer">
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />} {show ? 'Hide passwords' : 'Show passwords'}
        </button>
        {saveError && <Notice tone="error">{saveError}</Notice>}
        <div className="flex justify-end pt-2">
          <Button type="submit" loading={saving} disabled={!canSubmit}>
            Change password
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}
