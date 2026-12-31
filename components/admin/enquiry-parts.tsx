"use client";

// Enquiry pieces shared by the list's details panel and the full details page.

import React, { useState } from 'react';
import { toast } from 'sonner';
import { Inbox, Loader, CheckCircle2, Reply } from 'lucide-react';
import { Button, ButtonLink } from '@/components/admin/ui';
import { adminFetch } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

export interface Enquiry {
  id: string;
  enquiryId: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const ENQUIRY_STATUSES = [
  { value: 'New', label: 'New', icon: Inbox, hint: 'Not yet answered' },
  { value: 'In Progress', label: 'In progress', icon: Loader, hint: 'Being handled' },
  { value: 'Resolved', label: 'Resolved', icon: CheckCircle2, hint: 'Answered and closed' },
] as const;

export function useEnquiryStatus(onUpdated: (e: Enquiry) => void) {
  const [busy, setBusy] = useState<string | null>(null);
  const setStatus = async (e: Enquiry, status: string) => {
    if (e.status === status) return;
    setBusy(status);
    const res = await adminFetch<{ enquiry: Enquiry }>(`/api/admin/enquiries/${e.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setBusy(null);
    if (res.ok && res.data) {
      onUpdated(res.data.enquiry);
      toast.success(`Enquiry marked as ${status.toLowerCase()}`);
    } else {
      toast.error(res.error);
    }
  };
  return { busy, setStatus };
}

/** Three-way status picker: New / In progress / Resolved. */
export function EnquiryStatusPicker({ enquiry, busy, onChange }: { enquiry: Enquiry; busy: string | null; onChange: (s: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Enquiry status" className="grid grid-cols-3 gap-2">
      {ENQUIRY_STATUSES.map((s) => {
        const active = enquiry.status === s.value;
        const Icon = s.icon;
        return (
          <button
            key={s.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={!!busy}
            onClick={() => onChange(s.value)}
            className={cn(
              'rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer disabled:cursor-wait',
              active ? 'border-[#2B1A12] bg-[#2B1A12] text-white' : 'border-[#E6D9C5] bg-white hover:border-[#C99B4E]',
            )}
          >
            <span className="flex items-center gap-1.5 text-sm font-semibold">
              <Icon className={cn('w-4 h-4', busy === s.value && 'animate-spin')} aria-hidden /> {s.label}
            </span>
            <span className={cn('block text-xs mt-0.5', active ? 'text-[#E8C77E]' : 'text-[#76685C]')}>{s.hint}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Opens the admin's mail app with a reply; offers to move a New enquiry to In progress. */
export function ReplyButton({ enquiry, onReplied }: { enquiry: Enquiry; onReplied?: () => void }) {
  const href = `mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: ${enquiry.subject}`)}&body=${encodeURIComponent(
    `Dear ${enquiry.name},\n\nThank you for contacting FiJi Dental Care.\n\n\n\n— FiJi Dental Care\n\n> ${enquiry.message.split('\n').join('\n> ')}`,
  )}`;
  return (
    <ButtonLink href={href} variant="primary" size="sm" onClick={() => onReplied?.()}>
      <Reply className="w-4 h-4" /> Reply by email
    </ButtonLink>
  );
}

export { Button };
