"use client";

// Appointment pieces shared by the list's details panel and the full details page.

import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { BadgeCheck, CheckCircle2, XCircle, RotateCcw, Phone, MessageCircle, Mail, RefreshCw } from 'lucide-react';
import { Button, ButtonLink, StatusBadge, Notice } from '@/components/admin/ui';
import { adminFetch, formatDateTime, phoneDigits } from '@/lib/admin-client';

export interface Appointment {
  id: string;
  bookingId: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  preferredDoctor: string;
  notes: string | null;
  status: string;
  dentistEmailStatus: string;
  dentistEmailError: string | null;
  dentistEmailSentAt: string | null;
  emailAttempts: number;
  patientEmailStatus: string;
  createdAt: string;
  updatedAt: string;
}

const STATUS_ACTIONS: Record<string, { to: string; label: string; icon: typeof BadgeCheck; variant: 'primary' | 'secondary' | 'danger-outline' }[]> = {
  Pending: [
    { to: 'Confirmed', label: 'Confirm appointment', icon: BadgeCheck, variant: 'primary' },
    { to: 'Cancelled', label: 'Cancel', icon: XCircle, variant: 'danger-outline' },
  ],
  Confirmed: [
    { to: 'Completed', label: 'Mark as completed', icon: CheckCircle2, variant: 'primary' },
    { to: 'Pending', label: 'Move back to pending', icon: RotateCcw, variant: 'secondary' },
    { to: 'Cancelled', label: 'Cancel', icon: XCircle, variant: 'danger-outline' },
  ],
  Completed: [{ to: 'Confirmed', label: 'Reopen as confirmed', icon: RotateCcw, variant: 'secondary' }],
  Cancelled: [{ to: 'Pending', label: 'Restore as pending', icon: RotateCcw, variant: 'secondary' }],
};

export function useAppointmentActions(onUpdated: (a: Appointment) => void) {
  const [busy, setBusy] = useState<string | null>(null);

  const changeStatus = async (a: Appointment, to: string) => {
    setBusy(to);
    const res = await adminFetch<{ appointment: Appointment }>(`/api/admin/appointments/${a.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: to }),
    });
    setBusy(null);
    if (res.ok && res.data) {
      onUpdated(res.data.appointment);
      toast.success(`Appointment marked as ${to.toLowerCase()}`);
    } else {
      // e.g. 409: the slot was taken by someone else while this one was cancelled
      toast.error(res.error);
    }
  };

  const resendEmail = async (a: Appointment) => {
    setBusy('email');
    const res = await adminFetch<{ appointment: Appointment }>(`/api/admin/appointments/${a.id}/notify`, { method: 'POST' });
    setBusy(null);
    const updated = (res.data as { appointment?: Appointment } | null)?.appointment;
    if (updated) onUpdated(updated);
    if (res.ok) toast.success('Notification email sent to the clinic');
    else toast.error(res.error);
  };

  return { busy, changeStatus, resendEmail };
}

export function StatusActions({ appointment, busy, onChange }: { appointment: Appointment; busy: string | null; onChange: (to: string) => void }) {
  const actions = STATUS_ACTIONS[appointment.status] ?? [];
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((act) => {
        const Icon = act.icon;
        return (
          <Button key={act.to} variant={act.variant} onClick={() => onChange(act.to)} loading={busy === act.to} disabled={!!busy && busy !== act.to}>
            {busy !== act.to && <Icon className="w-4 h-4" />} {act.label}
          </Button>
        );
      })}
    </div>
  );
}

export function ContactActions({ name, phone, email, subject }: { name: string; phone: string; email: string; subject: string }) {
  const digits = phoneDigits(phone).replace(/^\+/, '');
  const wa = digits.length === 10 ? `91${digits}` : digits;
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href={`tel:${phoneDigits(phone)}`} variant="secondary" size="sm">
        <Phone className="w-4 h-4" /> Call
      </ButtonLink>
      <ButtonLink href={`https://wa.me/${wa}`} variant="secondary" size="sm" target="_blank" rel="noopener noreferrer">
        <MessageCircle className="w-4 h-4" /> WhatsApp
      </ButtonLink>
      <ButtonLink href={`mailto:${email}?subject=${encodeURIComponent(subject)}`} variant="secondary" size="sm" aria-label={`Email ${name}`}>
        <Mail className="w-4 h-4" /> Email
      </ButtonLink>
    </div>
  );
}

export function EmailStatusBlock({ appointment, busy, onResend }: { appointment: Appointment; busy: string | null; onResend: () => void }) {
  const s = appointment.dentistEmailStatus;
  return (
    <div className="rounded-xl border border-[#E6D9C5] bg-white p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#2B1A12]">Email notifications</p>
        {s !== 'Sent' && (
          <Button size="sm" variant="secondary" onClick={onResend} loading={busy === 'email'}>
            {busy !== 'email' && <RefreshCw className="w-3.5 h-3.5" />} {s === 'Failed' ? 'Retry email' : 'Send email now'}
          </Button>
        )}
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-[#76685C]">To the clinic</dt>
          <dd className="mt-1">
            <StatusBadge status={s} />
          </dd>
        </div>
        <div>
          <dt className="text-[#76685C]">To the patient</dt>
          <dd className="mt-1">
            <StatusBadge status={appointment.patientEmailStatus} />
          </dd>
        </div>
      </dl>
      {s === 'Sent' && appointment.dentistEmailSentAt && (
        <p className="text-[13px] text-[#76685C]">Sent {formatDateTime(appointment.dentistEmailSentAt)}</p>
      )}
      {s === 'Failed' && appointment.dentistEmailError && (
        <Notice tone="error">
          {appointment.dentistEmailError}
          {appointment.emailAttempts > 0 && <span className="block text-xs mt-1">Attempts so far: {appointment.emailAttempts}</span>}
        </Notice>
      )}
      {s === 'NotConfigured' && (
        <p className="text-[13px] text-[#76685C]">
          Email isn’t set up yet.{' '}
          <Link href="/admin/settings?tab=email" className="text-[#8F6526] font-medium hover:underline">
            Configure email
          </Link>
        </p>
      )}
    </div>
  );
}

