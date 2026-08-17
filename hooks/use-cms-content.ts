import { useState, useEffect } from 'react';

export function useCmsContent<T>(slug: string, fallback: T): T {
  const [content, setContent] = useState<T>(fallback);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/content/${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.content) {
            setContent(data.content);
          }
        }
      } catch (err) {
        console.error(`Failed to load CMS content for ${slug}:`, err);
      }
    }
    load();
  }, [slug]);

  return content;
}
