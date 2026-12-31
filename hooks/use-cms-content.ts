import { useState, useEffect } from 'react';
import { mergeCmsContent } from '@/lib/cms-merge';

/**
 * Loads saved CMS copy for a page on the client. Starts with the defaults and
 * fills in saved values; blank or missing fields keep their default.
 */
export function useCmsContent<T extends Record<string, string>>(slug: string, fallback: T): T {
  const [content, setContent] = useState<T>(fallback);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(`/api/admin/content/${slug}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data.success && data.content) {
          setContent(mergeCmsContent(data.content, fallback));
        }
      } catch (err) {
        console.error(`Failed to load CMS content for ${slug}:`, err);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // fallback is a module-level constant at every call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return content;
}
