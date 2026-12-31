"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
      website: ''
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setErrorMessage(null);
        reset();
      } else {
        // Show the server's reason (validation, rate limit) instead of a generic message
        const result = await response.json().catch(() => ({}));
        setErrorMessage(typeof result.error === 'string' ? result.error : null);
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Error submitting contact enquiry:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto glass p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-[#E0B96F]/25 bg-[#4A3021]/70 backdrop-blur-xl relative overflow-hidden">
      {/* Subtle glowing elements */}
      <div className="absolute -top-12 -left-12 w-24 h-24 bg-[#D6AD63]/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-[#4A3021]/10 rounded-full blur-2xl pointer-events-none" />

      {submitStatus === 'success' ? (
        <div className="text-center py-10 sm:py-12 px-4 animate-fade-in font-sans">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#E0B96F]/10 border border-[#E0B96F]/35 rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 text-[#E0B96F]">
            <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-serif">Enquiry Submitted!</h3>
          <p className="text-muted-foreground mt-2 sm:mt-3 max-w-sm mx-auto text-xs sm:text-sm leading-relaxed">
            Thank you for reaching out. Your enquiry has been received. Our clinical panel coordinator will contact you shortly to address your inquiry.
          </p>
          <Button 
            className="mt-6 sm:mt-8 bg-[#4A3021] hover:bg-[#6B4F3F] text-white text-xs sm:text-sm" 
            variant="premium"
            onClick={() => setSubmitStatus('idle')}
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5 font-sans">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground font-serif">Send Us a Message</h3>
            <p className="text-xs text-muted-foreground">Fill in the details below to submit a contact inquiry to our clinic.</p>
          </div>

          {submitStatus === 'error' && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{errorMessage || 'Something went wrong. Please check your connection and try again.'}</span>
            </div>
          )}

          {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-foreground">Full Name *</label>
              <input
                suppressHydrationWarning={true}
                id="name"
                type="text"
                placeholder="e.g., Rajesh Kumar"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all ${
                  errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-accent'
                }`}
                disabled={isSubmitting}
                {...register('name', { required: 'Full name is required' })}
              />
              {errors.name && <span className="text-[10px] text-red-500 font-medium">{errors.name.message}</span>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-semibold text-foreground">Phone Number *</label>
              <input
                suppressHydrationWarning={true}
                id="phone"
                type="tel"
                placeholder="e.g., 9442157174"
                className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all ${
                  errors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-accent'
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

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-foreground">Email Address *</label>
            <input
              suppressHydrationWarning={true}
              id="email"
              type="email"
              placeholder="e.g., rajesh@domain.com"
              className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all ${
                errors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-accent'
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

          {/* Subject */}
          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-xs font-semibold text-foreground">Subject *</label>
            <input
              suppressHydrationWarning={true}
              id="subject"
              type="text"
              placeholder="e.g., Inquiry about treatment pricing"
              className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all ${
                errors.subject ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-accent'
              }`}
              disabled={isSubmitting}
              maxLength={150}
              {...register('subject', { required: 'Subject is required' })}
            />
            {errors.subject && <span className="text-[10px] text-red-500 font-medium">{errors.subject.message}</span>}
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-xs font-semibold text-foreground">Your Message *</label>
            <textarea
              suppressHydrationWarning={true}
              id="message"
              rows={4}
              placeholder="How can we help you? Describe your questions..."
              className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all resize-none ${
                errors.message ? 'border-red-500 focus:ring-red-500/20' : 'border-border focus:border-accent'
              }`}
              disabled={isSubmitting}
              maxLength={3000}
              {...register('message', { required: 'Message content is required' })}
            />
            {errors.message && <span className="text-[10px] text-red-500 font-medium">{errors.message.message}</span>}
          </div>

          <Button
            type="submit"
            variant="premium"
            className="w-full bg-[#E0B96F] hover:bg-[#E8C77E] text-[#2B1A12] font-bold py-3.5 rounded-xl shadow-[0_10px_30px_-12px_rgba(216,184,117,0.6)] border border-[#D6AD63] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer btn-magnetic"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-[#2B1A12]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Submitting...</span>
              </>
            ) : (
              <span>Send Message</span>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
