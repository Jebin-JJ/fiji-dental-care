"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock3,
  Trash2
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

export default function EnquiryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Delete workflow
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchEnquiryDetails = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`);
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setEnquiry(result.enquiry);
        } else {
          setError(result.error || 'Failed to load enquiry.');
        }
      } else {
        if (response.status === 401) {
          window.location.href = '/admin/login';
        } else if (response.status === 404) {
          setError('Enquiry message profile not found.');
        } else {
          setError('Failed to fetch from server.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchEnquiryDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const changeStatus = async (newStatus: string) => {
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
          setEnquiry(result.enquiry);
        }
      } else {
        alert('Failed to update status on the database.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating status.');
    }
  };

  const deleteRecord = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          router.push('/admin/enquiries');
          router.refresh();
        }
      } else {
        alert('Failed to delete enquiry.');
      }
    } catch (err) {
      console.error(err);
      alert('Connection error.');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  // Helper date formatter
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 font-sans">
        <div className="h-6 w-32 bg-secondary/15 animate-pulse rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 h-96 bg-secondary/10 dark:bg-white/5 animate-pulse rounded-3xl" />
          <div className="lg:col-span-4 h-64 bg-secondary/10 dark:bg-white/5 animate-pulse rounded-3xl" />
        </div>
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="space-y-6 font-sans py-12 max-w-lg mx-auto text-center">
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold font-serif text-foreground">Enquiry Not Found</h3>
        <p className="text-sm text-muted-foreground">{error || 'An unexpected error occurred.'}</p>
        <Link href="/admin/enquiries">
          <Button variant="outline" className="border-border rounded-xl mt-4">
            ← Back to Enquiries
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans pb-12">
      
      {/* 1. Back Navigation & Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/80 dark:border-white/5 pb-6">
        <div className="space-y-1">
          <Link href="/admin/enquiries" className="text-xs font-bold text-accent hover:underline flex items-center gap-1.5 uppercase tracking-wider mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Enquiries List
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold font-serif text-[#4A3428] dark:text-[#E7D8C9]">{enquiry.name}</h1>
            <span className="px-3 py-1 rounded-full text-[10px] font-black border font-mono tracking-widest bg-accent/15 text-[#C9A66B] border-accent/20">
              {enquiry.enquiryId}
            </span>
          </div>
        </div>

        {/* Top actions */}
        <div className="flex gap-2">
          <Button 
            onClick={() => setShowDeleteModal(true)}
            variant="outline"
            className="border-red-500/25 hover:bg-red-500/10 text-red-500 font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete Enquiry
          </Button>
        </div>
      </div>

      {/* 2. Main Details split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Message Details */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white/50 dark:bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-8">
            
            {/* Contact Coordinates */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Visitor Coordinates
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <User className="w-3.5 h-3.5 text-accent" /> Full Name
                  </div>
                  <p className="text-sm font-bold text-foreground font-serif">{enquiry.name}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <Phone className="w-3.5 h-3.5 text-accent" /> Phone Number
                  </div>
                  <a href={`tel:${enquiry.phone}`} className="text-sm font-bold text-[#4A3428] dark:text-[#E7D8C9] hover:underline block font-mono">
                    {enquiry.phone}
                  </a>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <Mail className="w-3.5 h-3.5 text-accent" /> Email Address
                  </div>
                  <a href={`mailto:${enquiry.email}`} className="text-sm font-bold text-[#4A3428] dark:text-[#E7D8C9] hover:underline block truncate font-mono">
                    {enquiry.email}
                  </a>
                </div>

              </div>
            </div>

            {/* Subject Line */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Subject Line
              </h3>
              <p className="text-sm font-bold text-[#4A3428] dark:text-[#E7D8C9] font-serif pt-1">
                {enquiry.subject}
              </p>
            </div>

            {/* Message Body - Readable card */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Message Content
              </h3>
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 p-6 rounded-2xl bg-secondary/10 dark:bg-white/5 border border-border/60">
                  <p className="text-sm text-foreground/95 leading-relaxed whitespace-pre-wrap italic">
                    "{enquiry.message}"
                  </p>
                </div>
              </div>
            </div>

            {/* Registry Info */}
            <div className="grid grid-cols-2 gap-4 text-[10px] text-muted-foreground pt-4 border-t border-border/40 font-mono">
              <div>Received: {formatDate(enquiry.createdAt)}</div>
              <div className="text-right">Last Database Sync: {new Date(enquiry.updatedAt).toLocaleString()}</div>
            </div>

          </div>

        </div>

        {/* Right Column: CRM Controller Panel */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-5">
            <h3 className="text-[10px] font-bold tracking-wider uppercase text-accent font-serif border-b border-border/85 pb-2">
              Enquiry Status Manager
            </h3>
            
            <div className="space-y-3.5">
              
              {/* Mark In Progress */}
              <button
                onClick={() => changeStatus('In Progress')}
                disabled={enquiry.status === 'In Progress'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-amber-500 hover:text-amber-500 transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Clock3 className="w-4 h-4 text-amber-500" />
                  <span>Mark In Progress</span>
                </div>
                {enquiry.status === 'In Progress' && <span className="text-[10px] text-amber-600 uppercase font-black">Active</span>}
              </button>

              {/* Mark Resolved */}
              <button
                onClick={() => changeStatus('Resolved')}
                disabled={enquiry.status === 'Resolved'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-emerald-500 hover:text-emerald-600 transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Mark Resolved</span>
                </div>
                {enquiry.status === 'Resolved' && <span className="text-[10px] text-emerald-600 dark:text-emerald-500 uppercase font-black">Active</span>}
              </button>

              {/* Reset to New */}
              <button
                onClick={() => changeStatus('New')}
                disabled={enquiry.status === 'New'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-accent hover:text-accent transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Clock3 className="w-4 h-4 text-accent" />
                  <span>Reset to New Status</span>
                </div>
                {enquiry.status === 'New' && <span className="text-[10px] text-accent uppercase font-black">Active</span>}
              </button>

            </div>

            {/* Note */}
            <div className="pt-2 text-[10px] text-muted-foreground leading-relaxed">
              <strong>Note:</strong> Transitioning status organizes enquiries list and updates counts of new inbox submissions.
            </div>

          </div>

        </div>

      </div>

      {/* Deletion Dialog */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl animate-scale-in text-center">
            
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-foreground">Delete Contact Enquiry</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Are you sure you want to delete enquiry <span className="font-bold text-foreground">{enquiry.enquiryId}</span>? This deletes the message permanently from the database.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border rounded-xl font-bold uppercase tracking-wider text-xs py-5"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                No, Cancel
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold uppercase tracking-wider text-xs py-5 cursor-pointer"
                onClick={deleteRecord}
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
