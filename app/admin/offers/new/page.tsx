"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { OfferForm } from '@/components/admin/offer-form';

export default function NewOfferPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <Link href="/admin/offers" className="text-muted-foreground hover:text-accent transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9]">Create New Offer</h1>
          <p className="text-sm text-muted-foreground mt-1">Design a promotional popup for your website visitors.</p>
        </div>
      </div>
      
      <OfferForm />
    </div>
  );
}
