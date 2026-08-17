"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Trash2, 
  Eye, 
  Check, 
  Clock,
  AlertTriangle,
  AlertCircle
} from 'lucide-react';

interface Enquiry {
  id: string;
  enquiryId: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function EnquiriesAdminPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'OLDEST'>('NEWEST');

  // Deletion Modal
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchEnquiries = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/enquiries');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setEnquiries(result.enquiries);
        } else {
          setError(result.error || 'Failed to load enquiries.');
        }
      } else {
        if (response.status === 401) {
          setError('Unauthorized. Redirecting to login...');
          window.location.href = '/admin/login';
        } else {
          setError('Failed to fetch contact enquiries.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred while loading data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setEnquiries(prev => 
            prev.map(enq => enq.id === id ? { ...enq, status: newStatus } : enq)
          );
        }
      } else {
        alert('Failed to update enquiry status.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving status.');
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/enquiries/${deleteConfirmId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setEnquiries(prev => prev.filter(enq => enq.id !== deleteConfirmId));
          setDeleteConfirmId(null);
        }
      } else {
        alert('Failed to delete enquiry.');
      }
    } catch (err) {
      console.error(err);
      alert('Connection error. Delete failed.');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredEnquiries = enquiries
    .filter(enq => {
      const matchesSearch = 
        enq.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        enq.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enq.enquiryId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'ALL' || enq.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'NEWEST' ? dateB - dateA : dateA - dateB;
    });

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-8 font-sans pb-12">
      
      {/* Page Header */}
      <div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">VISITOR FEEDBACK</span>
        <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Contact Enquiries</h1>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Toolbar Filter Card */}
      <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 border border-border dark:border-white/5 p-6 rounded-3xl space-y-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-4 items-end">
          
          {/* Search Box */}
          <div className="lg:col-span-6 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Search Name / Subject / Inquiry ID</label>
            <div className="relative">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80" />
              <input 
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Status Dropdown */}
          <div className="lg:col-span-3 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Status</label>
            <select
              className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Enquiries</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="lg:col-span-3 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Sort Order</label>
            <select
              className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer font-semibold text-accent"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
            </select>
          </div>

        </div>
      </div>

      {/* Enquiries list */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(idx => (
            <div key={idx} className="h-16 w-full rounded-2xl bg-secondary/10 dark:bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-4">
          
          <div className="text-xs text-muted-foreground font-semibold">
            <span>Showing {filteredEnquiries.length} of {enquiries.length} enquiries</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border dark:border-white/5">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F3EB] dark:bg-[#2D2118]/50 border-b border-border dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  <th className="p-4">Enquiry ID</th>
                  <th className="p-4">Visitor</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Update Status</th>
                  <th className="p-4">Created</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-12 text-center text-muted-foreground/60 italic font-semibold">
                      No enquiries found.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((enq) => {
                    let statusColor = 'bg-blue-500/10 text-blue-600 border-blue-500/25';
                    if (enq.status === 'In Progress') statusColor = 'bg-amber-500/10 text-amber-600 border-amber-500/25';
                    if (enq.status === 'Resolved') statusColor = 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25';

                    return (
                      <tr 
                        key={enq.id} 
                        className="border-b border-border/60 dark:border-white/5 hover:bg-secondary/5 transition-colors font-sans"
                      >
                        {/* Enquiry ID */}
                        <td className="p-4 font-bold font-mono text-accent">{enq.enquiryId}</td>
                        
                        {/* Visitor */}
                        <td className="p-4 font-bold text-foreground font-serif">{enq.name}</td>
                        
                        {/* Phone */}
                        <td className="p-4 text-muted-foreground font-mono">{enq.phone}</td>
                        
                        {/* Subject */}
                        <td className="p-4 text-muted-foreground font-semibold max-w-xs truncate">{enq.subject}</td>
                        
                        {/* Status */}
                        <td className="p-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${statusColor}`}>
                            {enq.status}
                          </span>
                        </td>
                        
                        {/* Update buttons */}
                        <td className="p-4 text-center">
                          <div className="inline-flex rounded-lg border border-border bg-background p-0.5 gap-0.5">
                            <button
                              onClick={() => updateStatus(enq.id, 'In Progress')}
                              disabled={enq.status === 'In Progress'}
                              className={`p-1.5 rounded-md hover:bg-secondary/15 transition-all text-amber-500 cursor-pointer ${
                                enq.status === 'In Progress' ? 'opacity-30 cursor-not-allowed' : ''
                              }`}
                              title="Mark In Progress"
                            >
                              <Clock className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateStatus(enq.id, 'Resolved')}
                              disabled={enq.status === 'Resolved'}
                              className={`p-1.5 rounded-md hover:bg-secondary/15 transition-all text-emerald-600 cursor-pointer ${
                                enq.status === 'Resolved' ? 'opacity-30 cursor-not-allowed' : ''
                              }`}
                              title="Mark Resolved"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        {/* Created Date */}
                        <td className="p-4 text-muted-foreground/60">{formatDate(enq.createdAt)}</td>

                        {/* View Details / Delete */}
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <Link href={`/admin/enquiries/${enq.id}`}>
                              <Button variant="outline" className="h-8 w-8 p-0 border-border hover:bg-secondary/15 rounded-lg text-accent" title="Read Message Details">
                                <Eye className="w-3.5 h-3.5" />
                              </Button>
                            </Link>
                            <Button 
                              variant="outline"
                              onClick={() => setDeleteConfirmId(enq.id)}
                              className="h-8 w-8 p-0 border-border hover:bg-red-500/10 rounded-lg text-red-500 cursor-pointer"
                              title="Delete Enquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl animate-scale-in text-center">
            
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-foreground">Delete Contact Enquiry</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Are you sure you want to delete this enquiry from the logs? This database record cannot be restored.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border rounded-xl font-bold uppercase tracking-wider text-xs py-5"
                onClick={() => setDeleteConfirmId(null)}
                disabled={isDeleting}
              >
                No, Cancel
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold uppercase tracking-wider text-xs py-5 cursor-pointer"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
