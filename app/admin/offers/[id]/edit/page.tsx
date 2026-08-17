"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { OfferForm } from '@/components/admin/offer-form';

export default function EditOfferPage() {
  const params = useParams();
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/offers/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setOffer(data.offer);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) load();
  }, [params.id]);

  if (loading) return <div className="p-10">Loading offer...</div>;
  if (!offer) return <div className="p-10">Offer not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <Link href="/admin/offers" className="text-muted-foreground hover:text-accent transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9]">Edit Offer</h1>
          <p className="text-sm text-muted-foreground mt-1">Update this promotional popup.</p>
        </div>
      </div>
      
      <OfferForm initialData={offer} />
    </div>
  );
}
