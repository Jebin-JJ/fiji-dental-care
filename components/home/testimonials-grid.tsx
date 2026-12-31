"use client";

import React, { useState } from 'react';
import { Star, Quote, Pause, Play } from 'lucide-react';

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
  const [paused, setPaused] = useState(false);

  // Two identical copies of the list make the loop seamless: the track slides
  // left by exactly one copy's width, then restarts invisibly.
  const copies = [0, 1];

  return (
    <section
      className="tone-light relative overflow-hidden border-t border-champagne/15 bg-espresso py-20 text-ivory sm:py-28 lg:py-32"
      aria-label="Patient reviews"
    >
      {/* Heading */}
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <div className="flex gap-1 text-champagne" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} aria-hidden className="h-4 w-4 fill-current" />
            ))}
          </div>
          <h2 className="display-tight mt-5 font-serif text-[2.25rem] font-medium text-ivory sm:text-[2.75rem] lg:text-[3.4rem]">
            What our patients say
          </h2>
          <p className="mt-5 max-w-[30rem] text-base leading-[1.75] text-parchment">
            Reviews left by patients of Dr. Ajila Theresita on Google.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-full border border-champagne/50 px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-champagne hover:bg-champagne/10"
        >
          {paused ? <Play aria-hidden className="h-4 w-4 text-champagne" /> : <Pause aria-hidden className="h-4 w-4 text-champagne" />}
          {paused ? 'Play reviews' : 'Pause reviews'}
        </button>
      </div>

      {/* Auto-scrolling ribbon */}
      <div className="marquee mt-14 sm:mt-16" data-paused={paused}>
        <div className="marquee-track">
          {copies.map((copy) => (
            <ul
              key={copy}
              className={`flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6 ${copy === 1 ? 'marquee-dup' : ''}`}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {patientReviews.map((review) => (
                <li key={`${copy}-${review.id}`} className="flex">
                  <figure className="flex w-[19rem] flex-col justify-between rounded-[6px] border border-champagne/20 bg-mocha p-7 transition-colors duration-300 hover:border-champagne/50 sm:w-[24rem] sm:p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 text-champagne" role="img" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} aria-hidden className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <Quote aria-hidden className="h-7 w-7 text-champagne/30" />
                      </div>
                      <blockquote className="mt-5">
                        <p className="font-serif text-[1.15rem] leading-[1.6] text-ivory sm:text-[1.25rem]">
                          {review.text}
                        </p>
                      </blockquote>
                    </div>
                    <figcaption className="mt-7 flex items-center gap-3.5 border-t border-champagne/20 pt-5">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-espresso font-serif text-base text-champagne"
                      >
                        {review.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-[0.95rem] font-medium text-ivory">{review.name}</span>
                        <span className="block text-[0.8rem] text-parchment">Google review, {review.date}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsGrid;
