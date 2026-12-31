import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin/admin-shell';

// The CRM must never be indexed. proxy.ts also sends X-Robots-Tag on every /admin response.
export const metadata: Metadata = {
  title: {
    absolute: 'Fiji Dental Care Admin',
    template: '%s | Fiji Dental Care Admin',
  },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: null,
  twitter: null,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
