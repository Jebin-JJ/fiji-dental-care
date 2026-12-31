"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/admin/ui';
import { Check, AlertCircle, Send, Eye, EyeOff, Mail, ShieldCheck } from 'lucide-react';

interface EmailSettings {
  enabled: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  hasPassword: boolean;
  passwordUnreadable: boolean;
  fromEmail: string;
  fromName: string;
  notifyEmail: string;
  sendPatientAck: boolean;
  isComplete: boolean;
}

const inputClass =
  'w-full mt-1.5 h-10 px-3 border border-[#E6D9C5] bg-white rounded-lg text-[15px] text-[#2B1A12] focus:outline-none focus:border-[#C99B4E] focus:ring-2 focus:ring-[#C99B4E]/25';
const labelClass = 'block text-sm font-medium text-[#2B1A12]';
const hintClass = 'mt-1 text-[13px] text-[#76685C]';

/** Admin → Settings → Email Notifications: SMTP + recipient settings for appointment emails. */
export function EmailSettingsPanel() {
  const [settings, setSettings] = useState<EmailSettings | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/settings/email', { cache: 'no-store' });
        if (res.status === 401) {
          window.location.href = '/admin/login';
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setSettings(data.settings);
      } catch {
        setLoadError('Could not load email settings.');
      }
    })();
  }, []);

  const update = <K extends keyof EmailSettings>(key: K, value: EmailSettings[K]) =>
    setSettings((s) => (s ? { ...s, [key]: value } : s));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/settings/email', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...settings, smtpPassword: password || undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not save email settings.');
      setSettings(data.settings);
      setPassword('');
      setMessage({ kind: 'ok', text: 'Email settings saved.' });
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof Error ? err.message : 'Could not save email settings.' });
    } finally {
      setSaving(false);
    }
  };

  const sendTest = async () => {
    setTesting(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/settings/email/test', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'The test email could not be sent.');
      setMessage({ kind: 'ok', text: data.message });
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof Error ? err.message : 'The test email could not be sent.' });
    } finally {
      setTesting(false);
    }
  };

  if (loadError) {
    return <p className="text-xs text-red-500 font-semibold">{loadError}</p>;
  }
  if (!settings) {
    return <div className="h-64 rounded-2xl bg-secondary/10 animate-pulse" />;
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="border-b border-[#F0E7DA] pb-4">
        <h2 className="text-lg font-semibold font-sans text-[#2B1A12]">Email notifications (SMTP)</h2>
        <p className="text-sm text-[#76685C] mt-0.5">
          SMTP settings used to email the dentist when a patient requests an appointment, and to send the patient an acknowledgement.
        </p>
      </div>

      {/* Status */}
      <div
        className={`p-4 rounded-lg border text-sm font-medium flex items-start gap-3 ${
          settings.isComplete
            ? 'bg-[#E3F3EA] border-[#BFE3CF] text-[#17654A]'
            : 'bg-[#FDF1DC] border-[#F2D7A6] text-[#8E560E]'
        }`}
      >
        {settings.isComplete ? <ShieldCheck className="w-4.5 h-4.5 shrink-0" /> : <AlertCircle className="w-4.5 h-4.5 shrink-0" />}
        <span>
          {settings.isComplete
            ? `Active. New appointment requests are emailed to ${settings.notifyEmail}.`
            : 'Not active. Appointments are still saved, but no emails are sent until these settings are complete and switched on.'}
        </span>
      </div>

      {settings.passwordUnreadable && (
        <div className="p-4 rounded-2xl border bg-[#FBEDEB] border-[#F0CBC6] text-[#A33636] text-sm font-medium flex items-start gap-3">
          <AlertCircle className="w-4.5 h-4.5 shrink-0" />
          <span>The saved SMTP password can no longer be read (the server&apos;s secret key changed). Please enter it again.</span>
        </div>
      )}

      {message && (
        <div
          role={message.kind === 'error' ? 'alert' : 'status'}
          className={`p-4 rounded-lg border text-sm font-medium flex items-start gap-3 ${
            message.kind === 'ok'
              ? 'bg-[#E3F3EA] border-[#BFE3CF] text-[#17654A]'
              : 'bg-[#FBEDEB] border-[#F0CBC6] text-[#A33636]'
          }`}
        >
          {message.kind === 'ok' ? <Check className="w-4.5 h-4.5 shrink-0" /> : <AlertCircle className="w-4.5 h-4.5 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      <div className="space-y-5 text-sm">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={(e) => update('enabled', e.target.checked)}
            className="mt-0.5 w-4.5 h-4.5 rounded border-border accent-accent cursor-pointer"
          />
          <div>
            <p className="font-semibold text-sm text-[#2B1A12]">Send appointment emails</p>
            <p className="text-[13px] text-[#76685C]">Email the dentist for every new appointment request.</p>
          </div>
        </label>

        <div>
          <label htmlFor="notifyEmail" className={labelClass}>Notification recipient (dentist email)</label>
          <input
            id="notifyEmail"
            type="email"
            value={settings.notifyEmail}
            onChange={(e) => update('notifyEmail', e.target.value)}
            placeholder="dentist@example.com"
            className={inputClass}
          />
          <p className={hintClass}>New appointment requests are sent here.</p>
        </div>

        <div className="h-px bg-[#F0E7DA]" />
        <h3 className="font-semibold font-sans text-[#2B1A12] text-base flex items-center gap-2">
          <Mail className="w-3.5 h-3.5" /> SMTP server
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="smtpHost" className={labelClass}>SMTP host</label>
            <input
              id="smtpHost"
              type="text"
              value={settings.smtpHost}
              onChange={(e) => update('smtpHost', e.target.value)}
              placeholder="smtp.gmail.com"
              autoComplete="off"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="smtpPort" className={labelClass}>Port</label>
            <input
              id="smtpPort"
              type="number"
              min={1}
              max={65535}
              value={settings.smtpPort}
              onChange={(e) => {
                const port = Number(e.target.value);
                update('smtpPort', port);
                if (port === 465) update('smtpSecure', true);
                if (port === 587 || port === 25) update('smtpSecure', false);
              }}
              className={inputClass}
            />
          </div>
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.smtpSecure}
            onChange={(e) => update('smtpSecure', e.target.checked)}
            className="mt-0.5 w-4.5 h-4.5 rounded border-border accent-accent cursor-pointer"
          />
          <div>
            <p className="font-semibold text-sm text-[#2B1A12]">Use SSL/TLS from the start</p>
            <p className="text-[13px] text-[#76685C]">Tick for port 465. Leave unticked for port 587 (STARTTLS is used automatically).</p>
          </div>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="smtpUser" className={labelClass}>SMTP username</label>
            <input
              id="smtpUser"
              type="text"
              value={settings.smtpUser}
              onChange={(e) => update('smtpUser', e.target.value)}
              placeholder="you@example.com"
              autoComplete="off"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="smtpPassword" className={labelClass}>SMTP password</label>
            <div className="relative">
              <input
                id="smtpPassword"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={settings.hasPassword ? '•••••••• (saved, leave blank to keep)' : 'App password'}
                autoComplete="new-password"
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-muted-foreground hover:text-accent cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className={hintClass}>Stored encrypted and never shown again. For Gmail, use an App Password.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fromEmail" className={labelClass}>Sender email</label>
            <input
              id="fromEmail"
              type="email"
              value={settings.fromEmail}
              onChange={(e) => update('fromEmail', e.target.value)}
              placeholder="appointments@yourclinic.com"
              className={inputClass}
            />
            <p className={hintClass}>Usually the same as the SMTP username.</p>
          </div>
          <div>
            <label htmlFor="fromName" className={labelClass}>Sender name</label>
            <input
              id="fromName"
              type="text"
              value={settings.fromName}
              onChange={(e) => update('fromName', e.target.value)}
              placeholder="Fiji Dental Care"
              className={inputClass}
            />
          </div>
        </div>

        <div className="h-px bg-[#F0E7DA]" />

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.sendPatientAck}
            onChange={(e) => update('sendPatientAck', e.target.checked)}
            className="mt-0.5 w-4.5 h-4.5 rounded border-border accent-accent cursor-pointer"
          />
          <div>
            <p className="font-semibold text-sm text-[#2B1A12]">Email the patient an acknowledgement</p>
            <p className="text-[13px] text-[#76685C]">
              Confirms the request was received and that the clinic will contact them. It does not say the appointment is confirmed.
            </p>
          </div>
        </label>
      </div>

      <div className="pt-4 border-t border-[#F0E7DA] flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={sendTest}
          disabled={testing || saving}
        >
          <Send className="w-3.5 h-3.5" />
          {testing ? 'Sending…' : 'Send test email'}
        </Button>
        <Button
          type="submit"
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save email settings'}
        </Button>
      </div>
      <p className="text-[13px] text-[#76685C] text-right -mt-3">The test uses the saved settings, so save any changes first.</p>
    </form>
  );
}

export default EmailSettingsPanel;
