"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  AlertCircle,
  CheckCircle,
  XCircle,
  HelpCircle
} from 'lucide-react';

interface SlotState {
  time: string;
  available: boolean;
}

export default function AppointmentAvailabilityPage() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [slots, setSlots] = useState<SlotState[]>([]);
  const [isClosed, setIsClosed] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Set default date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, []);

  // Fetch availability when selectedDate changes
  useEffect(() => {
    if (!selectedDate) return;

    setIsLoading(true);
    setError(null);

    fetch(`/api/appointments/availability?date=${selectedDate}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load slot availability data.');
        return res.json();
      })
      .then(data => {
        setSlots(data.slots || []);
        setIsClosed(data.closed || false);
      })
      .catch(err => {
        console.error('Error fetching availability roster:', err);
        setError(err.message || 'Error querying database for availability.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [selectedDate]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-8 font-sans pb-12">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/appointments">
          <Button variant="outline" className="border-border rounded-xl p-2.5">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase">CLINIC CALENDAR</span>
          <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Appointment Availability</h1>
        </div>
      </div>

      {/* Date Selector Tool */}
      <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 border border-border dark:border-white/5 p-6 rounded-3xl max-w-md shadow-sm space-y-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
            <CalendarIcon className="w-3.5 h-3.5 text-accent" /> Select Target Date
          </label>
          <input 
            type="date"
            className="w-full px-4 py-3 rounded-xl border border-border dark:border-white/5 bg-background/60 text-sm focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground font-semibold"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      {/* Availability Status Matrix */}
      <div className="bg-white/50 dark:bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
            <Clock className="w-4.5 h-4.5 text-accent" /> Hourly Slots Roster
          </h3>
          <p className="text-xs text-muted-foreground pt-1">
            Showing scheduled consultations availability status for <span className="font-bold text-foreground">{formatDate(selectedDate)}</span>.
          </p>
        </div>

        {isLoading ? (
          <div className="py-12 flex flex-col items-center justify-center text-muted-foreground gap-2">
            <svg className="animate-spin h-6 w-6 text-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-xs font-semibold uppercase tracking-wider animate-pulse">Quering slot states...</span>
          </div>
        ) : error ? (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : isClosed ? (
          <div className="py-12 text-center text-muted-foreground space-y-2 flex flex-col items-center justify-center">
            <XCircle className="w-12 h-12 text-red-500/40" />
            <h4 className="font-serif text-lg font-bold text-red-600 dark:text-red-500">Clinic Closed</h4>
            <p className="text-xs max-w-xs mx-auto">Sundays are non-working days. There are no consultation slots available for scheduling.</p>
          </div>
        ) : slots.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            <HelpCircle className="w-10 h-10 mx-auto opacity-50 mb-2" />
            <p className="text-xs">No slots registered for this date.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map(slot => (
              <div 
                key={slot.time}
                className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                  slot.available
                    ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                    : 'bg-red-500/5 dark:bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-sm font-bold font-mono">{slot.time}</span>
                  <p className="text-[10px] text-muted-foreground">
                    {slot.available ? 'Ready for new reservation' : 'Occupied by patient'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {slot.available ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-bold uppercase tracking-wider">Available</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-xs font-bold uppercase tracking-wider">Booked</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
