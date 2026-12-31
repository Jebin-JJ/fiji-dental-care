"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Phone, Mail, Trash2, UserRound } from 'lucide-react';
import { Button, Card, CardHeader, PageHeader, StatusBadge, DetailRow, ConfirmDialog, ErrorState, Skeleton } from '@/components/admin/ui';
import { type Enquiry, useEnquiryStatus, EnquiryStatusPicker, ReplyButton } from '@/components/admin/enquiry-parts';
import { ContactActions } from '@/components/admin/appointment-parts';
import { adminFetch, formatDateTime, phoneDigits } from '@/lib/admin-client';

export default function EnquiryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { busy, setStatus } = useEnquiryStatus(setEnquiry);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ enquiry: Enquiry }>(`/api/admin/enquiries/${id}`);
    if (res.ok && res.data) setEnquiry(res.data.enquiry);
    else setError(res.status === 404 ? 'This enquiry no longer exists. It may have been deleted.' : res.error);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (id) load();
  }, [id, load]);

  const handleDelete = async () => {
    setDeleting(true);
    const res = await adminFetch(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
    setDeleting(false);
    if (res.ok) {
      toast.success('Enquiry deleted');
      router.push('/admin/enquiries');
    } else {
      toast.error(res.error);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-8 w-72" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }
  if (error || !enquiry) {
    return (
      <div className="space-y-4 max-w-xl">
        <PageHeader title="Enquiry" back={{ href: '/admin/enquiries', label: 'All enquiries' }} />
        <ErrorState message={error || 'Could not load this enquiry.'} onRetry={load} />
      </div>
    );
  }

  const e = enquiry;
  return (
    <div className="space-y-5">
      <PageHeader
        back={{ href: '/admin/enquiries', label: 'All enquiries' }}
        title={e.subject}
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            <StatusBadge status={e.status} label={e.status === 'In Progress' ? 'In progress' : undefined} />
            <span className="tabular-nums">{e.enquiryId}</span>
            <span>· received {formatDateTime(e.createdAt)}</span>
          </span>
        }
        actions={
          <Button variant="danger-outline" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="w-4 h-4" /> Delete
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader title="Message" />
            <p className="px-5 pb-5 whitespace-pre-wrap text-[15px] leading-relaxed text-[#2B1A12] max-w-[70ch]">{e.message}</p>
          </Card>
          <Card className="p-5">
            <h2 className="text-base font-semibold font-sans mb-3">Status</h2>
            <EnquiryStatusPicker enquiry={e} busy={busy} onChange={(s) => setStatus(e, s)} />
          </Card>
        </div>

        <Card>
          <CardHeader title="From" />
          <div className="px-5 pb-5 space-y-3">
            <dl>
              <DetailRow label="Name" icon={UserRound}>{e.name}</DetailRow>
              <DetailRow label="Phone" icon={Phone}>
                <a href={`tel:${phoneDigits(e.phone)}`} className="hover:underline tabular-nums">{e.phone}</a>
              </DetailRow>
              <DetailRow label="Email" icon={Mail}>
                <a href={`mailto:${e.email}`} className="hover:underline break-all">{e.email}</a>
              </DetailRow>
            </dl>
            <ReplyButton enquiry={e} onReplied={() => e.status === 'New' && setStatus(e, 'In Progress')} />
            <ContactActions name={e.name} phone={e.phone} email={e.email} subject={`Re: ${e.subject}`} />
            <p className="text-[13px] text-[#76685C]">Last updated {formatDateTime(e.updatedAt)}</p>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this enquiry?"
        confirmLabel="Delete enquiry"
        description={
          <>
            <p>
              The message from <strong>{e.name}</strong> will be permanently removed.
            </p>
            <p className="mt-2 text-[#76685C]">This can’t be undone. To keep it, mark it as resolved instead.</p>
          </>
        }
      />
    </div>
  );
}
