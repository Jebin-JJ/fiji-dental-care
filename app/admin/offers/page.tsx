"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Edit2, Trash2, Eye, EyeOff, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface Offer {
  id: string;
  title: string;
  isActive: boolean;
  startDate: string | null;
  endDate: string | null;
}

export default function OffersPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOffers = async () => {
    try {
      const res = await fetch('/api/admin/offers');
      if (res.ok) {
        const data = await res.json();
        setOffers(data.offers);
      }
    } catch (err) {
      toast.error('Failed to load offers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const toggleActive = async (offer: Offer) => {
    if (!offer.isActive) {
      const activeExists = offers.some(o => o.isActive && o.id !== offer.id);
      if (activeExists) {
        if (!confirm('Another offer is currently active. Activating this will deactivate the current offer. Continue?')) {
          return;
        }
      }
    }
    try {
      const res = await fetch(`/api/admin/offers/${offer.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !offer.isActive })
      });
      if (res.ok) {
        toast.success(`Offer ${offer.isActive ? 'deactivated' : 'activated'}`);
        fetchOffers();
      } else {
        toast.error('Failed to update status');
      }
    } catch (err) {
      toast.error('An error occurred');
    }
  };

  const deleteOffer = async (id: string) => {
    if (!confirm('Are you sure you want to delete this offer?')) return;
    try {
      const res = await fetch(`/api/admin/offers/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Offer deleted');
        fetchOffers();
      } else {
        toast.error('Failed to delete offer');
      }
    } catch (err) {
      toast.error('An error occurred');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9]">Promotional Offers</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage popups and promotions for the website.</p>
        </div>
        <Link href="/admin/offers/new">
          <Button className="bg-accent hover:bg-[#8c6b45] text-white">
            <Plus className="w-4 h-4 mr-2" /> New Offer
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-[#2D2118]/40 border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF8F0] dark:bg-[#1A120B] text-xs uppercase font-semibold text-muted-foreground border-b border-border">
              <tr>
                <th className="px-6 py-4">Offer Title</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">Loading offers...</td>
                </tr>
              ) : offers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No promotional offers found.</td>
                </tr>
              ) : (
                offers.map(offer => (
                  <tr key={offer.id} className="hover:bg-secondary/5 transition-colors">
                    <td className="px-6 py-4 font-medium font-serif text-[#2D2118] dark:text-[#E7D8C9]">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-accent/70" />
                        {offer.title}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => toggleActive(offer)}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 transition-colors ${
                          offer.isActive 
                            ? 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {offer.isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {offer.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">
                      {offer.startDate ? new Date(offer.startDate).toLocaleDateString() : 'Always'} - {offer.endDate ? new Date(offer.endDate).toLocaleDateString() : 'Forever'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/offers/${offer.id}/edit`}>
                          <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </Link>
                        <button onClick={() => deleteOffer(offer.id)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
