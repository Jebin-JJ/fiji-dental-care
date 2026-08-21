import { useState, useEffect } from 'react';

interface GlobalSettings {
  clinicName: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  appointmentBtnText: string;
}

const fallbackSettings: GlobalSettings = {
  clinicName: 'Fiji Dental Care',
  logoUrl: '/images/IMG-20260718-WA0012.jpg.jpeg',
  phone: '+91 94421 57174',
  whatsapp: '9442157174',
  email: 'drajila@fijidentalcare.com',
  address: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109',
  appointmentBtnText: 'Book Appointment'
};

export function useGlobalSettings(): GlobalSettings {
  const [settings, setSettings] = useState<GlobalSettings>(fallbackSettings);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/settings/site');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.settings) {
            setSettings(data.settings);
          }
        }
      } catch (err) {
        console.error('Failed to load global settings:', err);
      }
    }
    load();
  }, []);

  return settings;
}
