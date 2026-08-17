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
  Calendar, 
  Clock, 
  Stethoscope, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock3,
  Trash2
} from 'lucide-react';

interface Appointment {
  id: string;
  bookingId: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  preferredDoctor: string;
  notes: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function AppointmentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Deletion state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAppointmentDetails = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/appointments/${id}`);
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAppointment(result.appointment);
        } else {
          setError(result.error || 'Failed to load appointment details.');
        }
      } else {
        if (response.status === 401) {
          window.location.href = '/admin/login';
        } else if (response.status === 404) {
          setError('Appointment booking profile not found.');
        } else {
          setError('Error loading records from database.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchAppointmentDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const changeStatus = async (newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/appointments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAppointment(result.appointment);
        }
      } else {
        const errResult = await response.json().catch(() => ({}));
        alert(errResult.error || 'Failed to update status on the database.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating status.');
    }
  };

  const deleteRecord = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/appointments/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          router.push('/admin/appointments');
          router.refresh();
        }
      } else {
        alert('Failed to delete appointment profile.');
      }
    } catch (err) {
      console.error(err);
      alert('Connection error. Delete failed.');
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

  if (error || !appointment) {
    return (
      <div className="space-y-6 font-sans py-12 max-w-lg mx-auto text-center">
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold font-serif text-foreground">Failed to Load Profile</h3>
        <p className="text-sm text-muted-foreground">{error || 'An unexpected error occurred.'}</p>
        <Link href="/admin/appointments">
          <Button variant="outline" className="border-border rounded-xl mt-4">
            ← Back to Appointments
          </Button>
        </Link>
      </div>
    );
  }

  // Define status configurations for the timeline progress bar
  const stages = ['Pending', 'Confirmed', 'Completed'];
  const currentStageIndex = stages.indexOf(appointment.status);
  const isCancelled = appointment.status === 'Cancelled';

  return (
    <div className="space-y-8 font-sans pb-12">
      
      {/* 1. Back Navigation & Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/80 dark:border-white/5 pb-6">
        <div className="space-y-1">
          <Link href="/admin/appointments" className="text-xs font-bold text-accent hover:underline flex items-center gap-1.5 uppercase tracking-wider mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Appointments List
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold font-serif text-[#4A3428] dark:text-[#E7D8C9]">{appointment.name}</h1>
            <span className="px-3 py-1 rounded-full text-[10px] font-black border font-mono tracking-widest bg-accent/15 text-[#C9A66B] border-accent/20">
              {appointment.bookingId}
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
            <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete Booking
          </Button>
        </div>
      </div>

      {/* 2. Visual Progress Timeline */}
      <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm">
        <h3 className="text-[10px] font-bold tracking-wider uppercase text-accent mb-6">Booking Flow Tracker</h3>
        
        {isCancelled ? (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 rounded-2xl flex items-center gap-3 font-semibold text-xs">
            <XCircle className="w-5 h-5 shrink-0" />
            <span>This appointment booking has been cancelled and its time slot has been released.</span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-4 relative px-4">
            
            {/* Horizontal Line connecting stages */}
            <div className="hidden sm:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-0.5 bg-secondary/15 z-0" />
            <div 
              className="hidden sm:block absolute left-10 top-1/2 -translate-y-1/2 h-0.5 bg-[#C9A66B] z-0 transition-all duration-500" 
              style={{ width: `${currentStageIndex === 1 ? '50%' : currentStageIndex === 2 ? '100%' : '0%'}` }}
            />

            {stages.map((stage, idx) => {
              const isActive = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              let Icon = Clock3;
              if (stage === 'Confirmed') Icon = Calendar;
              if (stage === 'Completed') Icon = CheckCircle;

              return (
                <div key={stage} className="flex sm:flex-col items-center gap-3 sm:gap-2 z-10 relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#4A3428] dark:bg-[#C9A66B] border-[#C9A66B]/50 text-white dark:text-[#2D2118]' 
                      : 'bg-background border-border text-muted-foreground'
                  } ${isCurrent ? 'ring-4 ring-accent/20' : ''}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left sm:text-center">
                    <p className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-[#4A3428] dark:text-[#C9A66B]' : 'text-muted-foreground'}`}>
                      {stage}
                    </p>
                    <p className="text-[10px] text-muted-foreground/80 mt-0.5">
                      {stage === 'Pending' && 'Request received'}
                      {stage === 'Confirmed' && (appointment.status === 'Confirmed' || appointment.status === 'Completed' ? 'Date confirmed' : 'Awaiting confirmation')}
                      {stage === 'Completed' && (appointment.status === 'Completed' ? 'Treatment finished' : 'Incomplete')}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        )}
      </div>

      {/* 3. Main Details split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Booking Profile Details */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white/50 dark:bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-8">
            
            {/* Patient Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Patient Contact Coordinates
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <User className="w-3.5 h-3.5 text-accent" /> Full Name
                  </div>
                  <p className="text-sm font-bold text-foreground font-serif">{appointment.name}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <Phone className="w-3.5 h-3.5 text-accent" /> Phone Number
                  </div>
                  <a href={`tel:${appointment.phone}`} className="text-sm font-bold text-[#4A3428] dark:text-[#E7D8C9] hover:underline block font-mono">
                    {appointment.phone}
                  </a>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <Mail className="w-3.5 h-3.5 text-accent" /> Email Address
                  </div>
                  <a href={`mailto:${appointment.email}`} className="text-sm font-bold text-[#4A3428] dark:text-[#E7D8C9] hover:underline block truncate font-mono">
                    {appointment.email}
                  </a>
                </div>

              </div>
            </div>

            {/* Appointment specifics */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Clinical Booking Specifics
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <Stethoscope className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-muted-foreground">Select Dental Program</p>
                    <p className="text-sm font-bold text-foreground">{appointment.service}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <User className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-muted-foreground">Assigned Dentist</p>
                    <p className="text-sm font-bold text-foreground">{appointment.preferredDoctor}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-muted-foreground">Preferred Appointment Date</p>
                    <p className="text-sm font-bold text-foreground">{formatDate(appointment.date)}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-muted-foreground">Preferred Time Slot</p>
                    <p className="text-sm font-bold text-foreground">{appointment.time}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Patient Notes */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold tracking-wider uppercase text-accent border-b border-border/85 pb-2">
                Patient Symptom Notes / Comments
              </h3>
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent/5 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 p-4 rounded-2xl bg-secondary/10 dark:bg-white/5 border border-border/60">
                  <p className="text-xs text-foreground/95 leading-relaxed whitespace-pre-wrap italic">
                    {appointment.notes ? `"${appointment.notes}"` : 'No custom symptom notes provided.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Registry Info */}
            <div className="grid grid-cols-2 gap-4 text-[10px] text-muted-foreground pt-4 border-t border-border/40 font-mono">
              <div>Record Created: {new Date(appointment.createdAt).toLocaleString()}</div>
              <div className="text-right">Last Database Sync: {new Date(appointment.updatedAt).toLocaleString()}</div>
            </div>

          </div>

        </div>

        {/* Right Column: CRM Controller Panel */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-5">
            <h3 className="text-[10px] font-bold tracking-wider uppercase text-accent font-serif border-b border-border/85 pb-2">
              CRM Booking Status Controller
            </h3>
            
            <div className="space-y-3.5">
              
              {/* Confirm Trigger */}
              <button
                onClick={() => changeStatus('Confirmed')}
                disabled={appointment.status === 'Confirmed'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-accent hover:text-accent transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span>Confirm Booking Slot</span>
                </div>
                {appointment.status === 'Confirmed' && <span className="text-[10px] text-accent uppercase font-black">Active</span>}
              </button>

              {/* Complete Trigger */}
              <button
                onClick={() => changeStatus('Completed')}
                disabled={appointment.status === 'Completed'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-emerald-500 hover:text-emerald-600 transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Mark Treatment Completed</span>
                </div>
                {appointment.status === 'Completed' && <span className="text-[10px] text-emerald-600 dark:text-emerald-500 uppercase font-black">Active</span>}
              </button>

              {/* Cancel Trigger */}
              <button
                onClick={() => changeStatus('Cancelled')}
                disabled={appointment.status === 'Cancelled'}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-border dark:border-white/5 text-xs font-bold hover:border-red-500 hover:text-red-500 transition-all duration-300 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span>Cancel Booking Slot</span>
                </div>
                {appointment.status === 'Cancelled' && <span className="text-[10px] text-red-500 uppercase font-black">Active</span>}
              </button>

            </div>

            {/* Coordinator Info */}
            <div className="pt-2 text-[10px] text-muted-foreground leading-relaxed">
              <strong>Note:</strong> Transitioning the status immediately updates the dashboard statistics and notifies counts globally. Use the quick controls above to manage slot changes.
            </div>

          </div>

        </div>

      </div>

      {/* Deletion Dialog Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl animate-scale-in text-center">
            
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-foreground">Delete Booking Profile</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Are you sure you want to delete patient booking <span className="font-bold text-foreground">{appointment.bookingId}</span>? This deletes all files and notes permanently from the database.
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
