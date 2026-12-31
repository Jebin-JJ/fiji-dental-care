"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Tag, Info } from 'lucide-react';
import {
  Button,
  ButtonLink,
  Card,
  PageHeader,
  DataTable,
  Th,
  Td,
  StatusBadge,
  EmptyState,
  ErrorState,
  LoadingRows,
  ConfirmDialog,
  Notice,
} from '@/components/admin/ui';
import type { OfferRecord } from '@/components/admin/offer-form';
import { adminFetch, formatDateTime } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

/** What the website is doing with an offer right now. */
function offerState(o: OfferRecord): { status: string; label: string; detail: string } {
  const now = Date.now();
  const start = o.startDate ? new Date(o.startDate).getTime() : null;
  const end = o.endDate ? new Date(o.endDate).getTime() : null;
  if (end && end < now) return { status: 'Expired', label: 'Ended', detail: `Ended ${formatDateTime(o.endDate)}` };
  if (!o.isActive) return { status: 'Inactive', label: 'Off', detail: 'Not shown on the website' };
  if (start && start > now) return { status: 'Scheduled', label: 'Scheduled', detail: `Starts ${formatDateTime(o.startDate)}` };
  return { status: 'Active', label: 'Live now', detail: end ? `Showing until ${formatDateTime(o.endDate)}` : 'Showing with no end date' };
}

export default function OffersPage() {
  const [offers, setOffers] = useState<OfferRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [activateTarget, setActivateTarget] = useState<OfferRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<OfferRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ offers: OfferRecord[] }>('/api/admin/offers');
    if (res.ok && res.data) setOffers(res.data.offers);
    else setError(res.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const setActive = async (o: OfferRecord, isActive: boolean) => {
    setBusyId(o.id);
    // Partial update: only isActive changes; the offer's content is untouched.
    const res = await adminFetch(`/api/admin/offers/${o.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive }),
    });
    setBusyId(null);
    setActivateTarget(null);
    if (res.ok) {
      toast.success(isActive ? `“${o.title}” is now switched on` : `“${o.title}” is switched off`);
      load();
    } else toast.error(res.error);
  };

  const requestToggle = (o: OfferRecord) => {
    if (o.isActive) return setActive(o, false);
    if (offers.some((x) => x.isActive && x.id !== o.id)) return setActivateTarget(o);
    setActive(o, true);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await adminFetch(`/api/admin/offers/${deleteTarget.id}`, { method: 'DELETE' });
    setDeleting(false);
    if (res.ok) {
      setOffers((prev) => prev.filter((o) => o.id !== deleteTarget.id));
      toast.success('Offer deleted');
      setDeleteTarget(null);
    } else toast.error(res.error);
  };

  const current = offers.find((o) => offerState(o).status === 'Active');

  return (
    <div className="space-y-5">
      <PageHeader
        title="Offers"
        description="Promotional popups shown to website visitors. One offer can be switched on at a time."
        actions={
          <ButtonLink href="/admin/offers/new" variant="primary">
            <Plus className="w-4 h-4" /> New offer
          </ButtonLink>
        }
      />

      {error && <ErrorState message={error} onRetry={load} />}

      {!loading && !error && (
        <Notice tone={current ? 'success' : 'neutral'} icon={Info}>
          {current ? (
            <>
              <strong>“{current.title}”</strong> is showing on the website now.
            </>
          ) : (
            'No popup is showing on the website right now.'
          )}
        </Notice>
      )}

      <Card className="overflow-hidden">
        {loading ? (
          <LoadingRows rows={3} />
        ) : offers.length === 0 ? (
          <EmptyState
            icon={Tag}
            title="No offers yet"
            description="Create a popup to promote a seasonal discount or a new treatment."
            action={
              <ButtonLink href="/admin/offers/new" variant="primary">
                <Plus className="w-4 h-4" /> Create your first offer
              </ButtonLink>
            }
          />
        ) : (
          <DataTable>
            <thead>
              <tr>
                <Th>Offer</Th>
                <Th>Status</Th>
                <Th>Dates</Th>
                <Th>On website</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {offers.map((o) => {
                const st = offerState(o);
                return (
                  <tr key={o.id} className="hover:bg-[#FDFBF7]">
                    <Td>
                      <div className="flex items-center gap-3">
                        <span className="w-14 h-11 rounded-md border border-[#E6D9C5] bg-[#FBF7F0] overflow-hidden shrink-0 flex items-center justify-center">
                          {o.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={o.imageUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <Tag className="w-4 h-4 text-[#C9B9A2]" aria-hidden />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#2B1A12] truncate max-w-[22rem]">{o.title}</p>
                          {o.offerText && <p className="text-[13px] text-[#76685C] truncate max-w-[22rem]">{o.offerText}</p>}
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <StatusBadge status={st.status} label={st.label} />
                      <p className="text-xs text-[#76685C] mt-1">{st.detail}</p>
                    </Td>
                    <Td className="text-[13px] whitespace-nowrap">
                      <p>From: {o.startDate ? formatDateTime(o.startDate) : 'straight away'}</p>
                      <p className="text-[#76685C]">Until: {o.endDate ? formatDateTime(o.endDate) : 'no end date'}</p>
                    </Td>
                    <Td>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={o.isActive}
                        aria-label={`Show “${o.title}” on the website`}
                        disabled={busyId === o.id}
                        onClick={() => requestToggle(o)}
                        className={cn(
                          'relative w-11 h-6 rounded-full transition-colors cursor-pointer disabled:opacity-50',
                          o.isActive ? 'bg-[#21865A]' : 'bg-[#D9CDBB]',
                        )}
                      >
                        <span className={cn('absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform', o.isActive && 'translate-x-5')} />
                      </button>
                    </Td>
                    <Td className="text-right whitespace-nowrap">
                      <div className="inline-flex gap-1.5">
                        <ButtonLink href={`/admin/offers/${o.id}/edit`} variant="secondary" size="sm">
                          <Pencil className="w-3.5 h-3.5" /> Edit
                        </ButtonLink>
                        <Button size="sm" variant="danger-outline" aria-label={`Delete “${o.title}”`} title="Delete offer" onClick={() => setDeleteTarget(o)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </DataTable>
        )}
      </Card>

      <ConfirmDialog
        open={!!activateTarget}
        tone="primary"
        onClose={() => setActivateTarget(null)}
        onConfirm={() => activateTarget && setActive(activateTarget, true)}
        loading={!!busyId}
        title="Switch this offer on?"
        confirmLabel="Switch on"
        description={
          <p>
            Only one offer shows at a time. Switching on <strong>“{activateTarget?.title}”</strong> will switch off{' '}
            <strong>“{offers.find((x) => x.isActive)?.title}”</strong>.
          </p>
        }
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this offer?"
        confirmLabel="Delete offer"
        description={
          <>
            <p>
              <strong>“{deleteTarget?.title}”</strong> will be permanently removed{deleteTarget?.isActive ? ' and stop showing on the website' : ''}.
            </p>
            <p className="mt-2 text-[#76685C]">This can’t be undone.</p>
          </>
        }
      />
    </div>
  );
}
