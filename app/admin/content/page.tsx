"use client";

import React from 'react';
import Link from 'next/link';
import { Layout, Users, Star, Info, Mail, Image as ImageIcon, CreditCard, ExternalLink, ChevronRight, type LucideIcon } from 'lucide-react';
import { cmsPages } from '@/lib/cms-schema';
import { Card, PageHeader } from '@/components/admin/ui';

const icons: Record<string, LucideIcon> = {
  home: Layout,
  about: Info,
  services: Star,
  'meet-the-doctor': Users,
  gallery: ImageIcon,
  membership: CreditCard,
  contact: Mail,
};

export default function ContentPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Website content"
        description="Edit the text and images on the public website. Each page is split into the sections you see on the site."
      />

      <Card className="overflow-hidden">
        <ul className="divide-y divide-[#F0E7DA]">
          {cmsPages.map((page) => {
            const Icon = icons[page.slug] ?? Layout;
            const fieldCount = page.groups.reduce((n, g) => n + g.fields.length, 0);
            return (
              <li key={page.slug} className="flex items-center gap-4 px-5 py-4 hover:bg-[#FDFBF7]">
                <span className="w-10 h-10 rounded-lg bg-[#F6EBD6] text-[#8F6526] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <Link href={`/admin/content/${page.slug}/edit`} className="min-w-0 flex-1 group">
                  <p className="font-semibold text-[#2B1A12] group-hover:underline">{page.title}</p>
                  <p className="text-sm text-[#76685C] truncate">{page.description}</p>
                  <p className="text-[13px] text-[#9C8E80] mt-0.5">
                    {page.groups.length} section{page.groups.length === 1 ? '' : 's'}: {page.groups.map((g) => g.title).join(', ')} · {fieldCount} fields
                  </p>
                </Link>
                <a
                  href={page.publicPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 text-sm text-[#76685C] hover:text-[#2B1A12] shrink-0"
                  aria-label={`View ${page.title} on the website`}
                >
                  <ExternalLink className="w-4 h-4" /> View
                </a>
                <Link
                  href={`/admin/content/${page.slug}/edit`}
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-[#E6D9C5] text-[13px] font-semibold text-[#2B1A12] hover:border-[#C99B4E] shrink-0"
                >
                  Edit <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
