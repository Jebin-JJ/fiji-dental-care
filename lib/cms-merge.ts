// Kept separate from cms-schema.ts to avoid a circular import with home-content.ts.

/**
 * Overlay saved CMS values on the defaults. Missing, non-string or blank
 * values fall back to the default, so a page never renders an empty section.
 */
export function mergeCmsContent<T extends Record<string, string>>(stored: unknown, defaults: T): T {
  const out = { ...defaults };
  if (!stored || typeof stored !== 'object') return out;
  const record = stored as Record<string, unknown>;
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    const value = record[key as string];
    if (typeof value === 'string' && value.trim() !== '') {
      out[key] = value as T[keyof T];
    }
  }
  return out;
}
