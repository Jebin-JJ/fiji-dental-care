"use client";

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PromoPopupLayout } from './promo-popup-layout';

interface Offer {
  id: string;
  title: string;
  description: string | null;
  offerText: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  buttonText: string | null;
  buttonUrl: string | null;
}

export function PromoPopup() {
  // Patient promotions never open over the admin CRM.
  const isAdmin = (usePathname() || '').startsWith('/admin');
  const [offer, setOffer] = useState<Offer | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isAdmin) return;
    async function checkOffer() {
      try {
        const response = await fetch('/api/offers/active');
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.offer) {
            const currentOffer = data.offer;
            const storageKey = `fiji_dental_offer_seen_${currentOffer.id}`;
            const hasSeen = localStorage.getItem(storageKey) || sessionStorage.getItem(storageKey);
            
            if (!hasSeen) {
              setOffer(currentOffer);
              setTimeout(() => {
                setIsVisible(true);
              }, 1500);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching promo popup:', error);
      } finally {
        setIsLoaded(true);
      }
    }
    
    checkOffer();
  }, [isAdmin]);

  const handleClose = () => {
    setIsVisible(false);
    if (offer) {
      sessionStorage.setItem(`fiji_dental_offer_seen_${offer.id}`, 'true');
      localStorage.setItem(`fiji_dental_offer_seen_${offer.id}`, 'true');
    }
  };

  if (isAdmin || !isLoaded || !offer) return null;

  return (
    <PromoPopupLayout 
      offer={offer} 
      onClose={handleClose} 
      isVisible={isVisible} 
    />
  );
}
