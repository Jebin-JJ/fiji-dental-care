"use client";

import React, { useId, useState } from 'react';
import { Plus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="border-t border-champagne/20">
      {faqs.map((faq, idx) => {
        const isOpen = activeFaqIdx === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-button-${idx}`;
        return (
          <div key={idx} className="border-b border-champagne/20">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveFaqIdx(isOpen ? null : idx)}
                className="faq-trigger group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-serif text-[1.15rem] leading-snug transition-colors duration-300 sm:text-[1.3rem] ${
                    isOpen ? 'text-champagne' : 'text-ivory group-hover:text-champagne'
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 border-champagne bg-champagne text-deep'
                      : 'border-champagne/40 bg-mocha text-champagne group-hover:border-champagne'
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-2xl pb-7 pr-14 text-base leading-[1.8] text-parchment">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default FaqAccordion;
