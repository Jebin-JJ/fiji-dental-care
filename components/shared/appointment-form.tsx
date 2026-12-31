"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { services, doctor } from '@/lib/db';
import { clinicNow, type SlotStatus } from '@/lib/booking';
import { Button } from '@/components/ui/button';

interface AppointmentFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  timeSlot: string;
  notes?: string;
  /** Honeypot: hidden from people, filled in by bots. */
  website?: string;
}

type Slot = { time: string; status: SlotStatus; available: boolean };

const fieldBase =
  'w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all disabled:opacity-60';
const fieldClass = (hasError: boolean) =>
  `${fieldBase} ${hasError ? 'border-red-500 focus:ring-red-500/20' : 'border-border'}`;
const labelClass = 'text-xs font-semibold text-foreground';
const errorClass = 'text-[11px] text-red-400 font-medium';

export function AppointmentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [delivery, setDelivery] = useState<{ clinicNotified: boolean; acknowledgementSent: boolean } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [minDate, setMinDate] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    defaultValues: { name: '', phone: '', email: '', service: '', date: '', timeSlot: '', notes: '', website: '' },
  });

  const selectedDate = watch('date');
  const selectedSlot = watch('timeSlot');

  // Set on the client only, so the server-rendered HTML matches.
  useEffect(() => {
    setMinDate(clinicNow().date);
  }, []);

  const loadSlots = useCallback(async (date: string) => {
    setIsLoadingSlots(true);
    setSlotsError(null);
    try {
      const res = await fetch(`/api/appointments/availability?date=${date}`, { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not check availability.');
      setSlots(data.slots || []);
    } catch (err) {
      setSlots([]);
      setSlotsError(err instanceof Error ? err.message : 'Could not check availability.');
    } finally {
      setIsLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    setValue('timeSlot', '');
    if (!selectedDate) {
      setSlots([]);
      setSlotsError(null);
      return;
    }
    loadSlots(selectedDate);
  }, [selectedDate, setValue, loadSlots]);

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setBookingId(result.appointmentId || '');
        setDelivery({
          clinicNotified: result.clinicNotified !== false,
          acknowledgementSent: result.acknowledgementSent === true,
        });
        reset();
        setSlots([]);
        return;
      }

      setSubmitError(result.error || 'We could not book that appointment. Please try again.');
      // Slot was taken or has passed: refresh the times and clear the choice.
      if (response.status === 409 || response.status === 400) {
        setValue('timeSlot', '');
        if (data.date) loadSlots(data.date);
      }
    } catch {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openSlots = slots.filter((s) => s.available).length;

  return (
    <div className="w-full max-w-xl mx-auto glass p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-[#E0B96F]/25 bg-[#4A3021]/70 backdrop-blur-xl relative overflow-hidden">
      <div className="absolute -top-12 -left-12 w-24 h-24 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

      {bookingId !== null ? (
        <div className="text-center py-10 sm:py-12 px-4 animate-fade-in font-sans" role="status">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#E0B96F]/10 border border-[#E0B96F]/35 rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 text-[#E0B96F]">
            <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-serif">Appointment Requested!</h3>
          {bookingId && (
            <p className="mt-4 text-sm text-muted-foreground">
              Your booking reference:{' '}
              <span className="font-bold text-champagne tracking-wide">{bookingId}</span>
            </p>
          )}
          <p className="text-muted-foreground mt-3 max-w-sm mx-auto text-xs sm:text-sm leading-relaxed">
            Your request has been received. It is not confirmed yet: our team will call or WhatsApp you shortly to confirm your consultation.
          </p>
          {delivery?.acknowledgementSent && (
            <p className="text-muted-foreground mt-2 max-w-sm mx-auto text-xs leading-relaxed">
              We&apos;ve emailed you a copy of your request.
            </p>
          )}
          {delivery && !delivery.clinicNotified && (
            <p className="mt-4 max-w-sm mx-auto text-xs leading-relaxed rounded-xl border border-champagne/30 bg-champagne/10 px-4 py-3 text-champagne">
              Your request is saved, but we couldn&apos;t send the email alert to the clinic just now. For an urgent visit, please call us on +91 94421 57174.
            </p>
          )}
          <Button className="mt-6 sm:mt-8 text-xs sm:text-sm" variant="premium" onClick={() => { setBookingId(null); setDelivery(null); }}>
            Book Another Appointment
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-5 font-sans relative">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground font-serif">Book Your Consultation</h3>
            <p className="text-xs text-muted-foreground">Fill in the details below to request your consultation slot.</p>
          </div>

          {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="website">Website</label>
            <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className={labelClass}>Full Name *</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="e.g., Rajesh Kumar"
                className={fieldClass(!!errors.name)}
                disabled={isSubmitting}
                aria-invalid={!!errors.name}
                {...register('name', {
                  required: 'Full name is required',
                  validate: (v) => v.trim().length >= 2 || 'Please enter your full name',
                  maxLength: { value: 100, message: 'Name is too long' },
                })}
              />
              {errors.name && <span className={errorClass}>{errors.name.message}</span>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className={labelClass}>Mobile Number *</label>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="e.g., 9840012345"
                className={fieldClass(!!errors.phone)}
                disabled={isSubmitting}
                aria-invalid={!!errors.phone}
                {...register('phone', {
                  required: 'Mobile number is required',
                  pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter a valid 10-digit mobile number' },
                })}
              />
              {errors.phone && <span className={errorClass}>{errors.phone.message}</span>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className={labelClass}>Email Address *</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="e.g., rajesh@domain.com"
              className={fieldClass(!!errors.email)}
              disabled={isSubmitting}
              aria-invalid={!!errors.email}
              {...register('email', {
                required: 'Email address is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address' },
              })}
            />
            {errors.email && <span className={errorClass}>{errors.email.message}</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="service" className={labelClass}>Select Service *</label>
              <select
                id="service"
                className={fieldClass(!!errors.service)}
                disabled={isSubmitting}
                aria-invalid={!!errors.service}
                {...register('service', { required: 'Please select a service' })}
              >
                <option value="" className="bg-[#3A2519] text-[#FFF8ED]">Select a service</option>
                {services.map((svc) => (
                  <option key={svc.id} value={svc.title} className="bg-[#3A2519] text-[#FFF8ED]">{svc.title}</option>
                ))}
              </select>
              {errors.service && <span className={errorClass}>{errors.service.message}</span>}
            </div>

            <div className="space-y-1.5">
              <span className={labelClass}>Specialist Dentist</span>
              <div className="w-full px-4 py-2 rounded-xl border border-border bg-background/30 text-sm leading-tight">
                <span className="block text-foreground font-medium">{doctor.name}</span>
                <span className="block text-[11px] text-muted-foreground">{doctor.role}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="date" className={labelClass}>Preferred Date *</label>
            <input
              id="date"
              type="date"
              min={minDate || undefined}
              className={`${fieldClass(!!errors.date)} md:max-w-[calc(50%-0.5rem)]`}
              disabled={isSubmitting}
              aria-invalid={!!errors.date}
              {...register('date', {
                required: 'Please choose a date',
                validate: (v) => !minDate || v >= minDate || 'Please choose today or a later date',
              })}
            />
            {errors.date && <span className={errorClass}>{errors.date.message}</span>}
          </div>

          <fieldset className="space-y-2" disabled={isSubmitting}>
            <legend className={`${labelClass} flex w-full items-center justify-between mb-2`}>
              <span>Preferred Time *</span>
              {isLoadingSlots ? (
                <span className="text-[11px] text-accent animate-pulse font-medium">Checking availability...</span>
              ) : selectedDate && slots.length > 0 ? (
                <span className="text-[11px] text-muted-foreground font-medium">
                  {openSlots} of {slots.length} slots free
                </span>
              ) : null}
            </legend>

            {!selectedDate ? (
              <p className="text-xs text-muted-foreground rounded-xl border border-dashed border-border px-4 py-3">
                Choose a date to see available times.
              </p>
            ) : slotsError ? (
              <p className={`${errorClass} rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3`}>{slotsError}</p>
            ) : !isLoadingSlots && slots.length > 0 && openSlots === 0 ? (
              <p className="text-xs text-muted-foreground rounded-xl border border-dashed border-border px-4 py-3">
                No times left on this date. Please choose another day, or call us.
              </p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2" role="radiogroup">
                {slots.map((slot) => {
                  const checked = selectedSlot === slot.time;
                  return (
                    <label
                      key={slot.time}
                      className={`relative flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${
                        !slot.available
                          ? 'cursor-not-allowed border-border/40 text-muted-foreground'
                          : checked
                          ? 'cursor-pointer border-champagne bg-champagne text-deep shadow-md'
                          : 'cursor-pointer border-border text-foreground hover:border-champagne/70 hover:bg-champagne/10'
                      }`}
                    >
                      <input
                        type="radio"
                        value={slot.time}
                        disabled={!slot.available}
                        className="sr-only"
                        {...register('timeSlot', { required: 'Please choose a time' })}
                      />
                      <span className={`text-xs font-semibold ${!slot.available ? 'line-through' : ''}`}>{slot.time}</span>
                      {!slot.available && (
                        <span className="text-[10px] mt-0.5">{slot.status === 'past' ? 'Passed' : 'Booked'}</span>
                      )}
                    </label>
                  );
                })}
              </div>
            )}
            {errors.timeSlot && !slotsError && <span className={errorClass}>{errors.timeSlot.message}</span>}
          </fieldset>

          <div className="space-y-1.5">
            <label htmlFor="notes" className={labelClass}>Additional Notes / Symptoms (Optional)</label>
            <textarea
              id="notes"
              rows={3}
              maxLength={1000}
              placeholder="Tell us about your dental concern or request..."
              className={fieldClass(false)}
              disabled={isSubmitting}
              {...register('notes')}
            />
          </div>

          {submitError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs rounded-xl flex items-start gap-2" role="alert">
              <svg className="w-4 h-4 shrink-0 mt-px" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{submitError}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full mt-2 flex items-center justify-center gap-2"
            variant="premium"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-[#2B1A12]" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Sending request...
              </>
            ) : (
              'Book Appointment'
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
export default AppointmentForm;
