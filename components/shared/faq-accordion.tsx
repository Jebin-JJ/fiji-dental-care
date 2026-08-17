"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 80, damping: 15 } 
    }
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = activeFaqIdx === idx;
        return (
          <motion.div 
            key={idx} 
            className="rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 overflow-hidden transition-all duration-300"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
          >
            <button
              onClick={() => setActiveFaqIdx(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex justify-between items-center text-left text-foreground hover:text-accent transition-colors font-serif font-bold text-sm md:text-base cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown className={`w-4.5 h-4.5 text-accent shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-xs text-muted-foreground leading-relaxed animate-fade-in font-sans">
                {faq.answer}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
export default FaqAccordion;
