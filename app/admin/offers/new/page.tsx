"use client";

import React from 'react';
import { PageHeader } from '@/components/admin/ui';
import { OfferForm } from '@/components/admin/offer-form';

export default function NewOfferPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        back={{ href: '/admin/offers', label: 'All offers' }}
        title="New offer"
        description="Create a promotional popup for website visitors."
      />
      <OfferForm />
    </div>
  );
}
