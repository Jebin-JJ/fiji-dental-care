"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { PageHeader, ErrorState, Skeleton } from '@/components/admin/ui';
import { OfferForm, type OfferRecord } from '@/components/admin/offer-form';
import { adminFetch } from '@/lib/admin-client';

export default function EditOfferPage() {
  const { id } = useParams<{ id: string }>();
  const [offer, setOffer] = useState<OfferRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ offer: OfferRecord }>(`/api/admin/offers/${id}`);
    if (res.ok && res.data) setOffer(res.data.offer);
    else setError(res.status === 404 ? 'This offer no longer exists.' : res.error);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (id) load();
  }, [id, load]);

  return (
    <div className="space-y-5">
      <PageHeader back={{ href: '/admin/offers', label: 'All offers' }} title="Edit offer" description="Changes show on the website as soon as you save." />
      {loading ? (
        <Skeleton className="h-96 rounded-xl" />
      ) : error || !offer ? (
        <ErrorState message={error || 'Could not load this offer.'} onRetry={load} />
      ) : (
        <OfferForm initialData={offer} />
      )}
    </div>
  );
}
