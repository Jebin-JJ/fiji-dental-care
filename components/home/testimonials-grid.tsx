"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Star, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';

interface Testimonial {
  id: string;
  name: string;
  reviewsCount: string;
  rating: number;
  text: string;
  date: string;
}

const patientReviews: Testimonial[] = [
  {
    id: 'r1',
    name: 'Charu Shanmugam',
    reviewsCount: '13 reviews',
    rating: 5,
    text: 'Excellent doctor highly caring. I came for dental treatment. Doctor explained the whole process and reassured while doing every step. highly satisfied with the results... highly recommend for all dental procedures',
    date: '3 weeks ago'
  },
  {
    id: 'r2',
    name: 'Mamtha Roshni',
    reviewsCount: '2 reviews',
    rating: 5,
    text: "Highly recommend Fiji Dental Care for veneers! Dr.Ajila was friendly, and made the whole process smooth and comfortable. I'm extremely happy with my new smile. Thank you for the excellent care!",
    date: '3 weeks ago'
  },
  {
    id: 'r3',
    name: 'Its Me Nithi',
    reviewsCount: '1 review',
    rating: 5,
    text: 'Great experience. The doctor was very humble, caring, and took excellent care of us throughout the consultation. We truly appreciate the kindness, professionalism, and attention provided. Highly recommended.',
    date: '3 weeks ago'
  },
  {
    id: 'r4',
    name: 'Devi S S',
    reviewsCount: '2 reviews',
    rating: 5,
    text: 'Excellent service. The doctor was friendly, professional and explained the treatment clearly. Very clean and organized clinic. The appointment process was easy and the treatment exceeded my expectations.',
    date: '3 weeks ago'
  },
  {
    id: 'r5',
    name: 'Anu priya',
    reviewsCount: '6 reviews',
    rating: 5,
    text: "One of the best dentists I've visited. Dr.Ajila is patient, skilled, and makes you feel comfortable throughout the procedure.",
    date: '3 weeks ago'
  }
];

export function TestimonialsGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % patientReviews.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + patientReviews.length) % patientReviews.length);
  }, []);

  // Autoplay effect
  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isAutoplay, nextSlide]);

  return (
    <section className="py-20 md:py-28 bg-[#FFF8F0] dark:bg-[#1A120B] relative overflow-hidden border-t border-border">
      {/* Background visual glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          title="What Our Patients Say"
          subtitle="Google Reviews"
          description="Read real patient reviews and clinical feedback for Dr. Ajila Theresita MDS, reflecting our standard of dental care."
          align="center"
        />

        {/* Carousel Container */}
        <div 
          className="relative mt-8 sm:mt-12 bg-white/70 dark:bg-slate-900/60 border border-border dark:border-white/5 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 md:p-12 shadow-xl backdrop-blur-md"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          {/* Quote mark decorator */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 text-accent/10 select-none pointer-events-none">
            <MessageSquare className="w-12 h-12 sm:w-16 sm:h-16 rotate-180 fill-current" />
          </div>

          {/* Testimonial Active Slide */}
          <div className="min-h-[160px] sm:min-h-[180px] flex flex-col justify-between space-y-5 sm:space-y-6 relative z-10 transition-all duration-500 ease-in-out">
            <div className="space-y-3 sm:space-y-4">
              
              {/* Stars & Reviews badge */}
              <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                <div className="flex text-amber-500 gap-0.5">
                  {Array.from({ length: patientReviews[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current" />
                  ))}
                </div>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-black text-accent bg-[#F8F3EB] dark:bg-[#2D2118] px-2.5 py-0.5 rounded-full border border-accent/20">
                  {patientReviews[currentIndex].reviewsCount}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-foreground font-serif italic font-medium pt-1 select-text">
                "{patientReviews[currentIndex].text}"
              </p>
            </div>

            {/* Author info footer row */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 sm:pt-6 border-t border-border/50 font-sans">
              <div className="flex items-center gap-3">
                {/* Initial Avatar */}
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#4A3428] text-accent font-black text-xs sm:text-sm flex items-center justify-center font-serif shadow-sm shrink-0">
                  {patientReviews[currentIndex].name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-foreground">{patientReviews[currentIndex].name}</h4>
                  <p className="text-[9px] sm:text-[10px] text-muted-foreground uppercase font-semibold tracking-wider mt-0.5">Verified Google Reviewer</p>
                </div>
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-accent uppercase tracking-wider">{patientReviews[currentIndex].date}</span>
            </div>

          </div>

          {/* Slider Arrow Buttons (inside on mobile, translated out on desktop) */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 md:-left-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-border bg-background/90 hover:bg-secondary/15 flex items-center justify-center text-foreground hover:text-accent shadow-md transition-all cursor-pointer z-20 active:scale-95"
            title="Previous Review"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 md:-right-6 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-border bg-background/90 hover:bg-secondary/15 flex items-center justify-center text-foreground hover:text-accent shadow-md transition-all cursor-pointer z-20 active:scale-95"
            title="Next Review"
            aria-label="Next Review"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

        </div>

        {/* Carousel Slide Indicators / Dots */}
        <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
          {patientReviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex ? 'w-6 bg-accent' : 'w-2 bg-[#4A3428]/35 dark:bg-white/20 hover:bg-[#4A3428]/60'
              }`}
              title={`Jump to review ${index + 1}`}
              aria-label={`Jump to review ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TestimonialsGrid;
