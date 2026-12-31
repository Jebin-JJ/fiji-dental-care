// Client helpers shared by the admin screens: a fetch wrapper that handles an
// expired session, and date formatting that never shifts a booking date.

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
}

/**
 * fetch() for admin APIs. Sends the user to the login page when the session
 * has expired, and always resolves with a readable error message.
 */
export async function adminFetch<T = Record<string, unknown>>(
  url: string,
  init?: RequestInit,
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { cache: 'no-store', ...init });
    const body = await res.json().catch(() => null);
    if (res.status === 401) {
      if (typeof window !== 'undefined') {
        window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname)}`;
      }
      return { ok: false, status: 401, data: null, error: 'Your session has expired. Please sign in again.' };
    }
    if (!res.ok || (body && body.success === false)) {
      return {
        ok: false,
        status: res.status,
        data: body,
        error: (body && (body.error as string)) || `The server returned an error (${res.status}).`,
      };
    }
    return { ok: true, status: res.status, data: body as T, error: null };
  } catch {
    return { ok: false, status: 0, data: null, error: 'Could not reach the server. Check your connection and try again.' };
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** "2026-12-31" → "Thu, 31 Dec 2026". Parsed as a calendar date, so no time-zone shift. */
export function formatBookingDate(dateStr: string, withWeekday = true): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
  if (!m) return dateStr;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
  return `${withWeekday ? `${WEEKDAYS[wd]}, ` : ''}${d} ${MONTHS[mo - 1]} ${y}`;
}

/** A timestamp → "31 Dec 2026, 4:05 PM" in the viewer's local time. */
export function formatDateTime(value: string | Date | null | undefined): string {
  if (!value) return '—';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (isNaN(date.getTime())) return String(value);
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/** A timestamp → "31 Dec 2026". */
export function formatDay(value: string | Date | null | undefined): string {
  if (!value) return '—';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** "3 min ago", "Yesterday", or a date. */
export function timeAgo(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  const diff = Date.now() - date.getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min} min ago`;
  const hrs = Math.round(min / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.round(hrs / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return formatDay(date);
}

/** Digits only, for tel: and WhatsApp links. */
export function phoneDigits(phone: string): string {
  return (phone || '').replace(/[^\d+]/g, '');
}
