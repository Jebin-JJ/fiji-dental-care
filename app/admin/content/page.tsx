"use client";

import React from 'react';
import Link from 'next/link';
import { Edit2, Layout, FileText, Users, Star, Info, Mail, Image, CreditCard } from 'lucide-react';

const pages = [
  { slug: 'home', title: 'Home Page', description: 'Hero section, features, and main landing content', icon: Layout },
  { slug: 'about', title: 'About Us', description: 'Clinic history, mission, and vision', icon: Info },
  { slug: 'services', title: 'Services Overview', description: 'List of treatments and categories', icon: Star },
  { slug: 'meet-the-doctor', title: 'Meet the Doctor', description: 'Doctor bio, qualifications, and specialties', icon: Users },
  { slug: 'gallery', title: 'Smile Gallery', description: 'Before and after smile transformation cases', icon: Image },
  { slug: 'membership', title: 'Membership Plans', description: 'Subscription plans and pricing details', icon: CreditCard },
  { slug: 'contact', title: 'Contact Page', description: 'Contact info, hours, and map details', icon: Mail },
];

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9]">Website Content</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage static text and images across the public website pages.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map(page => (
          <Link key={page.slug} href={`/admin/content/${page.slug}/edit`}>
            <div className="bg-white dark:bg-[#2D2118]/40 border border-border rounded-2xl p-6 hover:border-accent/50 hover:shadow-md transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                <page.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9] text-lg">{page.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{page.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider">
                <Edit2 className="w-3 h-3" /> Edit Content
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
