"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { services, doctor } from '@/lib/db';
import { Button } from '@/components/ui/button';

interface AppointmentFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  doctor: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export function AppointmentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [availableSlots, setAvailableSlots] = useState<{ time: string, available: boolean }[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<AppointmentFormData>({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: '',
      doctor: doctor.name,
      date: '',
      timeSlot: '',
      notes: ''
    }
  });

  const selectedDate = watch('date');

  useEffect(() => {
    if (!selectedDate) {
      setAvailableSlots([]);
      setSlotsError(null);
      return;
    }

    // Validate Sunday selection
    const dateObj = new Date(`${selectedDate}T00:00:00`);
    if (dateObj.getDay() === 0) {
      setSlotsError('Clinic is closed on Sundays. Please select another date.');
      setAvailableSlots([]);
      setValue('timeSlot', '');
      return;
    }

    setSlotsError(null);
    setIsLoadingSlots(true);

    fetch(`/api/appointments/availability?date=${selectedDate}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load slots');
        return res.json();
      })
      .then(data => {
        setAvailableSlots(data.slots || []);
      })
      .catch(err => {
        console.error(err);
        setSlotsError('Error checking slot availability.');
      })
      .finally(() => {
        setIsLoadingSlots(false);
      });
  }, [selectedDate, setValue]);

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      // Client-side guard for Sunday
      const dateObj = new Date(`${data.date}T00:00:00`);
      if (dateObj.getDay() === 0) {
        alert("Fiji Dental Care is closed on Sundays. Please select another day.");
        setIsSubmitting(false);
        return;
      }

      // API call to the Next.js server route
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
        setAvailableSlots([]);
      } else {
        if (response.status === 409) {
          const errData = await response.json();
          alert(errData.error || "This appointment slot has just been booked. Please select another available time.");
          
          // Re-fetch availability to update slot options
          if (data.date) {
            setIsLoadingSlots(true);
            const avRes = await fetch(`/api/appointments/availability?date=${data.date}`);
            if (avRes.ok) {
              const avData = await avRes.json();
              setAvailableSlots(avData.slots || []);
            }
            setIsLoadingSlots(false);
          }
        }
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Error submitting appointment:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto glass p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-white/20 dark:border-white/5 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl relative overflow-hidden">
      {/* Subtle glowing elements */}
      <div className="absolute -top-12 -left-12 w-24 h-24 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-[#4A3428]/10 rounded-full blur-2xl pointer-events-none" />

      {submitStatus === 'success' ? (
        <div className="text-center py-10 sm:py-12 px-4 animate-fade-in font-sans">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 text-emerald-600">
            <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-serif">Appointment Requested!</h3>
          <p className="text-muted-foreground mt-2 sm:mt-3 max-w-sm mx-auto text-xs sm:text-sm leading-relaxed">
            Thank you! Our clinical team in Hosur will contact you within 10-15 minutes via phone or WhatsApp to finalize your consultation booking.
          </p>
          <Button 
            className="mt-6 sm:mt-8 bg-[#4A3428] hover:bg-[#6B4F3F] text-white text-xs sm:text-sm" 
            variant="premium"
            onClick={() => setSubmitStatus('idle')}
          >
            Book Another Appointment
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5 font-sans">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground font-serif">Book Your Consultation</h3>
            <p className="text-xs text-muted-foreground">Fill in the details below to secure your priority consultation slot.</p>
          </div>

          {submitStatus === 'error' && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>Something went wrong. Please check your connection and try again.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-foreground/80">Full Name *</label>
              <input
                suppressHydrationWarning={true}
                id="name"
                type="text"
                placeholder="e.g., Rajesh Kumar"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting}
                {...register('name', { required: 'Full name is required' })}
              />
              {errors.name && <span className="text-[10px] text-red-500 font-medium">{errors.name.message}</span>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-semibold text-foreground/80">Phone Number *</label>
              <input
                suppressHydrationWarning={true}
                id="phone"
                type="tel"
                placeholder="e.g., 9840012345"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting}
                {...register('phone', {
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: 'Please enter a valid 10-digit mobile number'
                  }
                })}
              />
              {errors.phone && <span className="text-[10px] text-red-500 font-medium">{errors.phone.message}</span>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-foreground/80">Email Address *</label>
            <input
              suppressHydrationWarning={true}
              id="email"
              type="email"
              placeholder="e.g., rajesh@domain.com"
              className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                errors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
              }`}
              disabled={isSubmitting}
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address'
                }
              })}
            />
            {errors.email && <span className="text-[10px] text-red-500 font-medium">{errors.email.message}</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Service */}
            <div className="space-y-1.5">
              <label htmlFor="service" className="text-xs font-semibold text-foreground/80">Select Service *</label>
              <select
                suppressHydrationWarning={true}
                id="service"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.service ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting}
                {...register('service', { required: 'Please select a service' })}
              >
                <option value="" className="dark:bg-slate-900">Select a Service</option>
                {services.map((svc) => (
                  <option key={svc.id} value={svc.title} className="dark:bg-slate-900">{svc.title}</option>
                ))}
              </select>
              {errors.service && <span className="text-[10px] text-red-500 font-medium">{errors.service.message}</span>}
            </div>

            {/* Doctor */}
            <div className="space-y-1.5">
              <label htmlFor="doctor" className="text-xs font-semibold text-foreground/80">Specialist Dentist *</label>
              <select
                suppressHydrationWarning={true}
                id="doctor"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.doctor ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting}
                {...register('doctor', { required: 'Please select a doctor' })}
              >
                <option value={doctor.name} className="dark:bg-slate-900">{doctor.name} ({doctor.role})</option>
              </select>
              {errors.doctor && <span className="text-[10px] text-red-500 font-medium">{errors.doctor.message}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date */}
            <div className="space-y-1.5">
              <label htmlFor="date" className="text-xs font-semibold text-foreground/80">Preferred Date *</label>
              <input
                suppressHydrationWarning={true}
                id="date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.date ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting}
                {...register('date', { required: 'Appointment date is required' })}
              />
              {errors.date && <span className="text-[10px] text-red-500 font-medium">{errors.date.message}</span>}
            </div>

            {/* Time Slot */}
            <div className="space-y-1.5">
              <label htmlFor="timeSlot" className="text-xs font-semibold text-foreground/80 flex items-center justify-between">
                <span>Preferred Time Slot *</span>
                {isLoadingSlots && (
                  <span className="text-[10px] text-accent animate-pulse font-medium">Checking availability...</span>
                )}
              </label>
              <select
                suppressHydrationWarning={true}
                id="timeSlot"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                  errors.timeSlot ? 'border-red-500 focus:ring-red-500/20' : 'border-border'
                }`}
                disabled={isSubmitting || isLoadingSlots || !selectedDate || slotsError !== null}
                {...register('timeSlot', { required: 'Time slot is required' })}
              >
                <option value="" className="dark:bg-slate-900">
                  {!selectedDate 
                    ? 'Select date first' 
                    : slotsError 
                    ? 'Closed' 
                    : 'Select Slot'}
                </option>
                {availableSlots.map(slot => (
                  <option 
                    key={slot.time} 
                    value={slot.time} 
                    disabled={!slot.available} 
                    className="dark:bg-slate-900 disabled:text-slate-400 dark:disabled:text-slate-600 font-semibold"
                  >
                    {slot.time} {!slot.available ? '— Booked' : ''}
                  </option>
                ))}
              </select>
              {slotsError && <span className="text-[10px] text-red-500 font-medium block mt-1">{slotsError}</span>}
              {errors.timeSlot && !slotsError && <span className="text-[10px] text-red-500 font-medium block mt-1">{errors.timeSlot.message}</span>}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label htmlFor="notes" className="text-xs font-semibold text-foreground/80">Additional Notes / Symptoms (Optional)</label>
            <textarea
              suppressHydrationWarning={true}
              id="notes"
              rows={3}
              placeholder="Tell us about your dental concern or request..."
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              disabled={isSubmitting}
              {...register('notes')}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full mt-4 flex items-center justify-center gap-2" 
            variant="premium"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing Booking...
              </>
            ) : (
              'Confirm Appointment Request'
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
export default AppointmentForm;
