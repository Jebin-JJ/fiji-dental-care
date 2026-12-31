"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Offer {
  title: string;
  description: string | null;
  offerText: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  buttonText: string | null;
  buttonUrl: string | null;
}

interface PromoPopupLayoutProps {
  offer: Offer;
  onClose: () => void;
  isVisible: boolean;
}

export function PromoPopupLayout({ offer, onClose, isVisible }: PromoPopupLayoutProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-3xl bg-[#3A2519] dark:bg-[#2B1A12] rounded-3xl shadow-2xl overflow-hidden border border-accent/20 flex flex-col md:flex-row text-left"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 text-[#FFF8ED] dark:text-[#DCC7AC] transition-colors"
              aria-label="Close offer popup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Section */}
            {offer.imageUrl && (
              <div className="w-full md:w-1/2 relative h-48 md:h-auto min-h-[250px]">
                <Image 
                  src={offer.imageUrl}
                  alt={offer.imageAlt || offer.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Content Section */}
            <div className={`p-8 md:p-10 flex flex-col justify-center ${offer.imageUrl ? 'w-full md:w-1/2' : 'w-full text-center items-center'}`}>
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#FFF8ED] dark:text-[#DCC7AC] font-serif leading-tight">
                  {offer.title}
                </h3>
                
                {offer.description && (
                  <p className="text-muted-foreground text-sm md:text-base">
                    {offer.description}
                  </p>
                )}

                {offer.offerText && (
                  <div className="bg-accent/10 rounded-xl p-4 my-2 border border-accent/20">
                    <p className="text-accent font-bold text-lg md:text-xl font-serif">
                      {offer.offerText}
                    </p>
                  </div>
                )}

                {offer.buttonText && (
                  <div className={`pt-2 ${offer.imageUrl ? '' : 'flex justify-center'}`}>
                    <Link href={offer.buttonUrl || '/appointment'} onClick={onClose} className="inline-block">
                      <button className="bg-accent hover:bg-[#9A7545] text-white px-8 py-3 rounded-full font-bold transition-colors shadow-lg shadow-accent/30 w-full md:w-auto">
                        {offer.buttonText}
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
