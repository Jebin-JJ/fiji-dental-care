// Booking rules shared by the appointment form and the booking APIs, so the
// client and server always agree. Client-safe: no server-only imports.
//
// Clinic hours (as published on the site): open every day.
//   Mon, Wed–Sun: 11:00 AM – 8:00 PM
//   Tue:          4:00 PM – 8:00 PM

export const CLINIC_TIME_ZONE = 'Asia/Kolkata';

const FULL_DAY_SLOTS = ['11:00 AM', '12:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];
const TUESDAY_SLOTS = ['4:00 PM', '5:00 PM', '6:00 PM'];

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date in YYYY-MM-DD form. */
export function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const m = DATE_RE.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

/** Day of week (0 = Sunday) for a YYYY-MM-DD date, independent of any time zone. */
export function dayOfWeek(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** All bookable slot labels for a date, in order. */
export function slotsForDate(dateStr: string): string[] {
  return dayOfWeek(dateStr) === 2 ? TUESDAY_SLOTS : FULL_DAY_SLOTS;
}

/** Current date (YYYY-MM-DD) and minutes since midnight at the clinic. */
export function clinicNow(now: Date = new Date()): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

/** "4:00 PM" → minutes since midnight. */
export function slotToMinutes(slot: string): number {
  const m = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(slot);
  if (!m) return NaN;
  let hours = Number(m[1]) % 12;
  if (m[3] === 'PM') hours += 12;
  return hours * 60 + Number(m[2]);
}

export type SlotStatus = 'available' | 'booked' | 'past';

/**
 * Status of each slot on a date. A slot that has already started (clinic
 * time) is "past"; one with an active booking is "booked".
 */
export function slotStatuses(
  dateStr: string,
  bookedTimes: Set<string>,
  now: Date = new Date(),
): { time: string; status: SlotStatus; available: boolean }[] {
  const today = clinicNow(now);
  return slotsForDate(dateStr).map((time) => {
    let status: SlotStatus = 'available';
    if (dateStr < today.date || (dateStr === today.date && slotToMinutes(time) <= today.minutes)) {
      status = 'past';
    } else if (bookedTimes.has(time)) {
      status = 'booked';
    }
    return { time, status, available: status === 'available' };
  });
}
