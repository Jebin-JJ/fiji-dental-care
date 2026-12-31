// Validates offer/popup input for create (full) and update (partial) requests.
// On update, only fields present in the body are changed, so toggling an offer
// on/off never clears its text, image or dates.

type OfferData = {
  title?: string;
  description?: string | null;
  offerText?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  buttonText?: string | null;
  buttonUrl?: string | null;
  isActive?: boolean;
  startDate?: Date | null;
  endDate?: Date | null;
};

const TEXT_FIELDS = ['description', 'offerText', 'imageUrl', 'imageAlt', 'buttonText', 'buttonUrl'] as const;
const MAX_LEN: Record<string, number> = { description: 2000, offerText: 200, imageUrl: 500, imageAlt: 200, buttonText: 60, buttonUrl: 500 };

function parseDate(v: unknown): Date | null | 'invalid' {
  if (v === null || v === '' || v === undefined) return null;
  if (typeof v !== 'string' && !(v instanceof Date)) return 'invalid';
  const d = new Date(v);
  return isNaN(d.getTime()) ? 'invalid' : d;
}

export function parseOfferInput(
  body: unknown,
  mode: 'create' | 'update',
  existing?: { startDate: Date | null; endDate: Date | null },
): { data: OfferData } | { error: string } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'Invalid request body' };
  const b = body as Record<string, unknown>;
  const data: OfferData = {};

  if (mode === 'create' || 'title' in b) {
    const title = typeof b.title === 'string' ? b.title.trim() : '';
    if (!title) return { error: 'Give the offer a title.' };
    if (title.length > 120) return { error: 'Title must be 120 characters or fewer.' };
    data.title = title;
  }

  for (const key of TEXT_FIELDS) {
    if (!(key in b)) continue;
    const v = b[key];
    if (v !== null && v !== undefined && typeof v !== 'string') return { error: `"${key}" must be text.` };
    const s = typeof v === 'string' ? v.trim() : '';
    if (s.length > MAX_LEN[key]) return { error: `"${key}" is too long.` };
    data[key] = s || null;
  }

  if (data.buttonUrl && !/^(\/|https?:\/\/|tel:|mailto:|#)/i.test(data.buttonUrl)) {
    return { error: 'Button link must start with /, https://, tel: or mailto:.' };
  }

  if ('isActive' in b) data.isActive = !!b.isActive;
  else if (mode === 'create') data.isActive = false;

  for (const key of ['startDate', 'endDate'] as const) {
    if (!(key in b)) continue;
    const d = parseDate(b[key]);
    if (d === 'invalid') return { error: `${key === 'startDate' ? 'Start' : 'End'} date is not a valid date.` };
    data[key] = d;
  }

  const start = data.startDate !== undefined ? data.startDate : existing?.startDate ?? null;
  const end = data.endDate !== undefined ? data.endDate : existing?.endDate ?? null;
  if (start && end && end < start) return { error: 'The end date must be after the start date.' };

  return { data };
}
