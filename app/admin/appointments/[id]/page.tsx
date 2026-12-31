"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { CalendarDays, Clock, Stethoscope, UserRound, StickyNote, Phone, Mail, Trash2, Check } from 'lucide-react';
import {
  Button,
  ButtonLink,
  Card,
  CardHeader,
  PageHeader,
  StatusBadge,
  DetailRow,
  ConfirmDialog,
  ErrorState,
  Skeleton,
} from '@/components/admin/ui';
import {
  type Appointment,
  useAppointmentActions,
  StatusActions,
  ContactActions,
  EmailStatusBlock,
} from '@/components/admin/appointment-parts';
import { adminFetch, formatBookingDate, formatDateTime, phoneDigits } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

const STAGES = ['Pending', 'Confirmed', 'Completed'];

export default function AppointmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { busy, changeStatus, resendEmail } = useAppointmentActions(setAppointment);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ appointment: Appointment }>(`/api/admin/appointments/${id}`);
    if (res.ok && res.data) setAppointment(res.data.appointment);
    else setError(res.status === 404 ? 'This appointment no longer exists. It may have been deleted.' : res.error);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (id) load();
  }, [id, load]);

  const handleDelete = async () => {
    setDeleting(true);
    const res = await adminFetch(`/api/admin/appointments/${id}`, { method: 'DELETE' });
    setDeleting(false);
    if (res.ok) {
      toast.success('Appointment deleted');
      router.push('/admin/appointments');
    } else {
      toast.error(res.error);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Skeleton className="lg:col-span-2 h-80 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !appointment) {
    return (
      <div className="space-y-4 max-w-xl">
        <PageHeader title="Appointment" back={{ href: '/admin/appointments', label: 'All appointments' }} />
        <ErrorState message={error || 'Could not load this appointment.'} onRetry={load} />
      </div>
    );
  }

  const a = appointment;
  const stageIndex = STAGES.indexOf(a.status);

  return (
    <div className="space-y-5">
      <PageHeader
        back={{ href: '/admin/appointments', label: 'All appointments' }}
        title={a.name}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            <StatusBadge status={a.status} />
            <span className="tabular-nums">{a.bookingId}</span>
            <span>· received {formatDateTime(a.createdAt)}</span>
          </span>
        }
        actions={
          <Button variant="danger-outline" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="w-4 h-4" /> Delete
          </Button>
        }
      />

      {/* Progress */}
      <Card className="p-5">
        {a.status === 'Cancelled' ? (
          <p className="text-sm text-[#A33636]">This appointment was cancelled and its time slot released for other patients.</p>
        ) : (
          <ol className="flex items-center gap-2" aria-label="Appointment progress">
            {STAGES.map((s, i) => {
              const done = i <= stageIndex;
              return (
                <li key={s} className="flex items-center gap-2 flex-1 last:flex-none">
                  <span
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border shrink-0',
                      done ? 'bg-[#2B1A12] border-[#2B1A12] text-[#E8C77E]' : 'bg-white border-[#E6D9C5] text-[#76685C]',
                    )}
                    aria-hidden
                  >
                    {i < stageIndex ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </span>
                  <span className={cn('text-sm', done ? 'font-semibold text-[#2B1A12]' : 'text-[#76685C]')}>
                    {s}
                    {i === stageIndex && <span className="sr-only"> (current)</span>}
                  </span>
                  {i < STAGES.length - 1 && <span className={cn('flex-1 h-px', i < stageIndex ? 'bg-[#2B1A12]' : 'bg-[#E6D9C5]')} aria-hidden />}
                </li>
              );
            })}
          </ol>
        )}
        <div className="mt-4 pt-4 border-t border-[#F0E7DA]">
          <StatusActions appointment={a} busy={busy} onChange={(to) => changeStatus(a, to)} />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <Card className="lg:col-span-2">
          <CardHeader title="Visit details" />
          <dl className="px-5 pb-4">
            <DetailRow label="Date" icon={CalendarDays}>{formatBookingDate(a.date)}</DetailRow>
            <DetailRow label="Time" icon={Clock}>{a.time}</DetailRow>
            <DetailRow label="Treatment" icon={Stethoscope}>{a.service}</DetailRow>
            <DetailRow label="Doctor" icon={UserRound}>{a.preferredDoctor}</DetailRow>
            <DetailRow label="Patient’s notes" icon={StickyNote}>
              {a.notes ? <span className="whitespace-pre-wrap">{a.notes}</span> : <span className="text-[#9C8E80]">None</span>}
            </DetailRow>
          </dl>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Contact the patient" />
            <div className="px-5 pb-5 space-y-3">
              <dl>
                <DetailRow label="Phone" icon={Phone}>
                  <a href={`tel:${phoneDigits(a.phone)}`} className="hover:underline tabular-nums">{a.phone}</a>
                </DetailRow>
                <DetailRow label="Email" icon={Mail}>
                  <a href={`mailto:${a.email}`} className="hover:underline">{a.email}</a>
                </DetailRow>
              </dl>
              <ContactActions name={a.name} phone={a.phone} email={a.email} subject={`Your appointment at FiJi Dental Care (${a.bookingId})`} />
            </div>
          </Card>
          <Card className="p-0 border-0 bg-transparent">
            <EmailStatusBlock appointment={a} busy={busy} onResend={() => resendEmail(a)} />
          </Card>
          <ButtonLink href="/admin/appointments" variant="link">
            Back to all appointments
          </ButtonLink>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this appointment?"
        confirmLabel="Delete appointment"
        description={
          <>
            <p>
              <strong>{a.name}</strong> on {formatBookingDate(a.date)} at {a.time} will be permanently removed.
            </p>
            <p className="mt-2 text-[#76685C]">This can’t be undone. To keep a record, cancel it instead.</p>
          </>
        }
      />
    </div>
  );
}
