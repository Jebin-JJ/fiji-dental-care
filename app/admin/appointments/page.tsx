"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  CalendarDays,
  List,
  ChevronLeft,
  ChevronRight,
  Download,
  Clock,
  Phone,
  Mail,
  Trash2,
  ExternalLink,
  Stethoscope,
  UserRound,
  StickyNote,
  Hash,
  CalendarPlus,
  FilterX,
} from 'lucide-react';
import {
  Button,
  ButtonLink,
  Card,
  PageHeader,
  SegmentedTabs,
  SearchInput,
  FilterSelect,
  Input,
  DataTable,
  Th,
  Td,
  StatusBadge,
  Pagination,
  EmptyState,
  ErrorState,
  LoadingRows,
  Drawer,
  DetailRow,
  ConfirmDialog,
  toneDot,
  statusToneOf,
} from '@/components/admin/ui';
import { adminFetch, formatBookingDate, formatDateTime, phoneDigits } from '@/lib/admin-client';
import { clinicNow, slotToMinutes } from '@/lib/booking';
import { cn } from '@/lib/utils';
import {
  type Appointment,
  useAppointmentActions,
  StatusActions,
  ContactActions,
} from '@/components/admin/appointment-parts';
import { EmailStatusBlock } from '@/components/admin/appointment-parts';


type StatusFilter = 'ALL' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
type SortKey = 'received-desc' | 'received-asc' | 'visit-asc' | 'visit-desc';
const STATUSES: Exclude<StatusFilter, 'ALL'>[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
const PAGE_SIZE = 15;

const visitKey = (a: Appointment) => `${a.date} ${String(slotToMinutes(a.time)).padStart(4, '0')}`;

export default function AppointmentsAdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [view, setView] = useState<'LIST' | 'CALENDAR'>('LIST');
  const [status, setStatus] = useState<StatusFilter>('ALL');
  const [search, setSearch] = useState('');
  const [service, setService] = useState('ALL');
  const [when, setWhen] = useState('ALL');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sort, setSort] = useState<SortKey>('received-desc');
  const [page, setPage] = useState(1);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Dashboard links pass ?status=Pending etc.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('status');
    if (s && (STATUSES as string[]).includes(s)) setStatus(s as StatusFilter);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ appointments: Appointment[] }>('/api/admin/appointments');
    if (res.ok && res.data) setAppointments(res.data.appointments);
    else setError(res.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => setPage(1), [status, search, service, when, from, to, sort]);

  const today = clinicNow().date;
  const services = useMemo(() => Array.from(new Set(appointments.map((a) => a.service))).sort(), [appointments]);

  // Everything except the status tab, so tab counts reflect the other filters
  const baseFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, '');
    return appointments.filter((a) => {
      if (q) {
        const hit =
          a.name.toLowerCase().includes(q) ||
          a.bookingId.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.service.toLowerCase().includes(q) ||
          (qDigits.length >= 3 && a.phone.replace(/\D/g, '').includes(qDigits));
        if (!hit) return false;
      }
      if (service !== 'ALL' && a.service !== service) return false;
      if (when === 'TODAY' && a.date !== today) return false;
      if (when === 'UPCOMING' && a.date < today) return false;
      if (when === 'PAST' && a.date >= today) return false;
      if (from && a.date < from) return false;
      if (to && a.date > to) return false;
      return true;
    });
  }, [appointments, search, service, when, from, to, today]);

  const filtered = useMemo(() => {
    const list = status === 'ALL' ? baseFiltered : baseFiltered.filter((a) => a.status === status);
    return [...list].sort((a, b) => {
      switch (sort) {
        case 'received-asc':
          return a.createdAt.localeCompare(b.createdAt);
        case 'visit-asc':
          return visitKey(a).localeCompare(visitKey(b));
        case 'visit-desc':
          return visitKey(b).localeCompare(visitKey(a));
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [baseFiltered, status, sort]);

  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const filtersActive = !!(search || service !== 'ALL' || when !== 'ALL' || from || to);
  const clearFilters = () => {
    setSearch('');
    setService('ALL');
    setWhen('ALL');
    setFrom('');
    setTo('');
  };

  const selected = appointments.find((a) => a.id === selectedId) ?? null;
  const replace = (updated: Appointment) => setAppointments((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await adminFetch(`/api/admin/appointments/${deleteTarget.id}`, { method: 'DELETE' });
    setDeleting(false);
    if (res.ok) {
      setAppointments((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      if (selectedId === deleteTarget.id) setSelectedId(null);
      toast.success(`Appointment ${deleteTarget.bookingId} deleted`);
      setDeleteTarget(null);
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Appointments"
        description="Booking requests from the website. Open one to confirm it, contact the patient or update its status."
        actions={
          <>
            <ButtonLink href="/admin/appointments/availability" variant="secondary">
              <Clock className="w-4 h-4" /> Availability
            </ButtonLink>
            <Button variant="secondary" onClick={() => window.open('/api/admin/export/appointments', '_blank')}>
              <Download className="w-4 h-4" /> Export CSV
            </Button>
            <div className="inline-flex rounded-lg border border-[#E6D9C5] bg-white p-0.5" role="group" aria-label="View">
              {(
                [
                  ['LIST', List, 'List'],
                  ['CALENDAR', CalendarDays, 'Calendar'],
                ] as const
              ).map(([v, Icon, label]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={cn(
                    'inline-flex items-center gap-1.5 h-9 px-3 rounded-md text-sm font-medium cursor-pointer',
                    view === v ? 'bg-[#2B1A12] text-white' : 'text-[#49372B] hover:bg-[#F4ECDF]',
                  )}
                >
                  <Icon className="w-4 h-4" aria-hidden /> {label}
                </button>
              ))}
            </div>
          </>
        }
      />

      {error && <ErrorState message={error} onRetry={load} />}

      {view === 'LIST' ? (
        <>
          <SegmentedTabs
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              { value: 'ALL', label: 'All', count: baseFiltered.length },
              ...STATUSES.map((s) => ({ value: s, label: s, count: baseFiltered.filter((a) => a.status === s).length })),
            ]}
          />

          <Card className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <SearchInput
                className="sm:col-span-2 lg:col-span-4"
                label="Search"
                value={search}
                onChange={setSearch}
                placeholder="Name, booking ID, phone or email"
              />
              <FilterSelect
                className="lg:col-span-2"
                label="Treatment"
                value={service}
                onChange={setService}
                options={[{ value: 'ALL', label: 'All treatments' }, ...services.map((s) => ({ value: s, label: s }))]}
              />
              <FilterSelect
                className="lg:col-span-2"
                label="Visit date"
                value={when}
                onChange={setWhen}
                options={[
                  { value: 'ALL', label: 'Any date' },
                  { value: 'TODAY', label: 'Today' },
                  { value: 'UPCOMING', label: 'Today and later' },
                  { value: 'PAST', label: 'Before today' },
                ]}
              />
              <div className="lg:col-span-2 grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label htmlFor="apt-from" className="block text-[13px] font-medium text-[#76685C]">From</label>
                  <Input id="apt-from" type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className="px-2 text-sm" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="apt-to" className="block text-[13px] font-medium text-[#76685C]">To</label>
                  <Input id="apt-to" type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className="px-2 text-sm" />
                </div>
              </div>
              <FilterSelect
                className="lg:col-span-2"
                label="Sort by"
                value={sort}
                onChange={(v) => setSort(v as SortKey)}
                options={[
                  { value: 'received-desc', label: 'Newest received' },
                  { value: 'received-asc', label: 'Oldest received' },
                  { value: 'visit-asc', label: 'Visit date, soonest' },
                  { value: 'visit-desc', label: 'Visit date, latest' },
                ]}
              />
            </div>
            {filtersActive && (
              <div className="mt-3 flex justify-end">
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <FilterX className="w-4 h-4" /> Clear filters
                </Button>
              </div>
            )}
          </Card>

          <Card className="overflow-hidden">
            {loading ? (
              <LoadingRows rows={6} />
            ) : filtered.length === 0 ? (
              appointments.length === 0 ? (
                <EmptyState icon={CalendarDays} title="No appointments yet" description="Bookings made on the website’s appointment page will appear here." />
              ) : (
                <EmptyState
                  title="No appointments match these filters"
                  description="Try a different status, date or search term."
                  action={
                    <Button variant="secondary" onClick={() => { clearFilters(); setStatus('ALL'); }}>
                      Show all appointments
                    </Button>
                  }
                />
              )
            ) : (
              <>
                {/* Desktop table */}
                <DataTable className="hidden md:block">
                  <thead>
                    <tr>
                      <Th>Patient</Th>
                      <Th>Treatment</Th>
                      <Th sortable sorted={sort === 'visit-asc' ? 'asc' : sort === 'visit-desc' ? 'desc' : false} onSort={() => setSort(sort === 'visit-asc' ? 'visit-desc' : 'visit-asc')}>
                        Visit
                      </Th>
                      <Th sortable sorted={sort === 'received-asc' ? 'asc' : sort === 'received-desc' ? 'desc' : false} onSort={() => setSort(sort === 'received-desc' ? 'received-asc' : 'received-desc')}>
                        Received
                      </Th>
                      <Th>Status</Th>
                      <Th className="text-right">Actions</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageItems.map((a) => (
                      <tr key={a.id} className="hover:bg-[#FDFBF7] cursor-pointer" onClick={() => setSelectedId(a.id)}>
                        <Td>
                          <p className="font-semibold text-[#2B1A12]">{a.name}</p>
                          <p className="text-[13px] text-[#76685C] tabular-nums">
                            {a.bookingId} · {a.phone}
                          </p>
                        </Td>
                        <Td className="max-w-[14rem]">
                          <p className="truncate">{a.service}</p>
                          <p className="text-[13px] text-[#76685C] truncate">{a.preferredDoctor}</p>
                        </Td>
                        <Td className="whitespace-nowrap">
                          <p className="text-[#2B1A12]">{a.date === today ? 'Today' : formatBookingDate(a.date)}</p>
                          <p className="text-[13px] text-[#76685C] tabular-nums">{a.time}</p>
                        </Td>
                        <Td className="whitespace-nowrap text-[13px] text-[#76685C]">{formatDateTime(a.createdAt)}</Td>
                        <Td>
                          <StatusBadge status={a.status} />
                        </Td>
                        <Td className="text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <div className="inline-flex items-center gap-1.5">
                            <Button size="sm" variant="secondary" onClick={() => setSelectedId(a.id)}>
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="danger-outline"
                              aria-label={`Delete appointment for ${a.name}`}
                              title="Delete appointment"
                              onClick={() => setDeleteTarget(a)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </DataTable>

                {/* Mobile cards */}
                <ul className="md:hidden divide-y divide-[#F0E7DA]">
                  {pageItems.map((a) => (
                    <li key={a.id}>
                      <button type="button" onClick={() => setSelectedId(a.id)} className="w-full text-left px-4 py-3.5 hover:bg-[#FDFBF7]">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-semibold text-[#2B1A12] truncate">{a.name}</p>
                            <p className="text-[13px] text-[#76685C] truncate">{a.service}</p>
                          </div>
                          <StatusBadge status={a.status} />
                        </div>
                        <p className="mt-1.5 text-sm text-[#49372B]">
                          {a.date === today ? 'Today' : formatBookingDate(a.date)}, {a.time}
                        </p>
                        <p className="text-xs text-[#9C8E80] mt-0.5">{a.bookingId}</p>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#F0E7DA]">
                  <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onPage={setPage} />
                </div>
              </>
            )}
          </Card>
        </>
      ) : (
        <CalendarView appointments={appointments} loading={loading} onOpen={setSelectedId} />
      )}

      <AppointmentDrawer
        appointment={selected}
        onClose={() => setSelectedId(null)}
        onUpdated={replace}
        onDelete={(a) => setDeleteTarget(a)}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this appointment?"
        confirmLabel="Delete appointment"
        description={
          deleteTarget && (
            <>
              <p>
                <strong>{deleteTarget.name}</strong> ({deleteTarget.bookingId}) on {formatBookingDate(deleteTarget.date)} at {deleteTarget.time} will be permanently removed.
              </p>
              <p className="mt-2 text-[#76685C]">This can’t be undone. To keep a record, set the status to Cancelled instead.</p>
            </>
          )
        }
      />
    </div>
  );
}

/* ───────────── Details panel ───────────── */

function AppointmentDrawer({
  appointment: a,
  onClose,
  onUpdated,
  onDelete,
}: {
  appointment: Appointment | null;
  onClose: () => void;
  onUpdated: (a: Appointment) => void;
  onDelete: (a: Appointment) => void;
}) {
  const { busy, changeStatus, resendEmail } = useAppointmentActions(onUpdated);
  if (!a) return null;
  return (
    <Drawer
      open
      onClose={onClose}
      title={a.name}
      subtitle={
        <span className="inline-flex items-center gap-2">
          <StatusBadge status={a.status} /> <span className="tabular-nums">{a.bookingId}</span>
        </span>
      }
      footer={
        <>
          <ButtonLink href={`/admin/appointments/${a.id}`} variant="secondary" size="sm">
            <ExternalLink className="w-4 h-4" /> Open full page
          </ButtonLink>
          <Button variant="danger-outline" size="sm" className="ml-auto" onClick={() => onDelete(a)}>
            <Trash2 className="w-4 h-4" /> Delete
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        <section>
          <h3 className="text-sm font-semibold text-[#2B1A12] font-sans mb-2">Update status</h3>
          {a.status === 'Cancelled' && (
            <p className="text-[13px] text-[#76685C] mb-2">The time slot was released. Restoring only works if nobody else has booked it since.</p>
          )}
          <StatusActions appointment={a} busy={busy} onChange={(to) => changeStatus(a, to)} />
        </section>

        <section>
          <h3 className="text-sm font-semibold text-[#2B1A12] font-sans mb-1">Visit</h3>
          <dl>
            <DetailRow label="Date" icon={CalendarDays}>{formatBookingDate(a.date)}</DetailRow>
            <DetailRow label="Time" icon={Clock}>{a.time}</DetailRow>
            <DetailRow label="Treatment" icon={Stethoscope}>{a.service}</DetailRow>
            <DetailRow label="Doctor" icon={UserRound}>{a.preferredDoctor}</DetailRow>
            <DetailRow label="Patient’s notes" icon={StickyNote}>
              {a.notes ? <span className="whitespace-pre-wrap">{a.notes}</span> : <span className="text-[#9C8E80]">None</span>}
            </DetailRow>
          </dl>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-[#2B1A12] font-sans mb-1">Patient</h3>
          <dl className="mb-3">
            <DetailRow label="Phone" icon={Phone}>
              <a href={`tel:${phoneDigits(a.phone)}`} className="hover:underline tabular-nums">{a.phone}</a>
            </DetailRow>
            <DetailRow label="Email" icon={Mail}>
              <a href={`mailto:${a.email}`} className="hover:underline">{a.email}</a>
            </DetailRow>
          </dl>
          <ContactActions name={a.name} phone={a.phone} email={a.email} subject={`Your appointment at FiJi Dental Care (${a.bookingId})`} />
        </section>

        <EmailStatusBlock appointment={a} busy={busy} onResend={() => resendEmail(a)} />

        <dl className="text-[13px] text-[#76685C] space-y-1">
          <div className="flex gap-2"><Hash className="w-3.5 h-3.5 mt-0.5" aria-hidden /><dt>Received</dt><dd className="text-[#49372B]">{formatDateTime(a.createdAt)}</dd></div>
          <div className="flex gap-2"><CalendarPlus className="w-3.5 h-3.5 mt-0.5" aria-hidden /><dt>Last updated</dt><dd className="text-[#49372B]">{formatDateTime(a.updatedAt)}</dd></div>
        </dl>
      </div>
    </Drawer>
  );
}

/* ───────────── Calendar ───────────── */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function CalendarView({ appointments, loading, onOpen }: { appointments: Appointment[]; loading: boolean; onOpen: (id: string) => void }) {
  const todayStr = clinicNow().date;
  const [ty, tm] = todayStr.split('-').map(Number);
  const [month, setMonth] = useState({ y: ty, m: tm - 1 });
  const [selected, setSelected] = useState(todayStr);

  const days = new Date(month.y, month.m + 1, 0).getDate();
  const lead = new Date(month.y, month.m, 1).getDay();
  const ds = (d: number) => `${month.y}-${String(month.m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const byDate = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const a of appointments) {
      const list = map.get(a.date) ?? [];
      list.push(a);
      map.set(a.date, list);
    }
    for (const list of map.values()) list.sort((x, y) => slotToMinutes(x.time) - slotToMinutes(y.time));
    return map;
  }, [appointments]);

  const shift = (delta: number) => {
    const d = new Date(month.y, month.m + delta, 1);
    setMonth({ y: d.getFullYear(), m: d.getMonth() });
    setSelected(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`);
  };

  const dayList = byDate.get(selected) ?? [];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
      <Card className="xl:col-span-2 p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl">
            {MONTHS[month.m]} {month.y}
          </h2>
          <div className="flex items-center gap-1.5">
            <Button variant="secondary" size="icon" aria-label="Previous month" onClick={() => shift(-1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setMonth({ y: ty, m: tm - 1 });
                setSelected(todayStr);
              }}
            >
              Today
            </Button>
            <Button variant="secondary" size="icon" aria-label="Next month" onClick={() => shift(1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-7 text-center text-[13px] font-medium text-[#76685C] pb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className={cn('grid grid-cols-7 gap-1', loading && 'opacity-50')}>
          {Array.from({ length: lead }).map((_, i) => (
            <div key={`e${i}`} />
          ))}
          {Array.from({ length: days }).map((_, i) => {
            const d = i + 1;
            const key = ds(d);
            const list = (byDate.get(key) ?? []).filter((a) => a.status !== 'Cancelled');
            const isSel = key === selected;
            const isToday = key === todayStr;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                aria-pressed={isSel}
                aria-label={`${d} ${MONTHS[month.m]}, ${list.length} appointment${list.length === 1 ? '' : 's'}`}
                className={cn(
                  'min-h-[64px] sm:min-h-[84px] rounded-lg border p-1.5 text-left flex flex-col cursor-pointer transition-colors',
                  isSel ? 'border-[#C99B4E] bg-[#FBF3E3] ring-1 ring-[#C99B4E]' : 'border-[#EFE6D8] hover:border-[#C99B4E] bg-white',
                )}
              >
                <span
                  className={cn(
                    'text-sm tabular-nums w-6 h-6 flex items-center justify-center rounded-full',
                    isToday ? 'bg-[#2B1A12] text-white font-semibold' : 'text-[#2B1A12]',
                  )}
                >
                  {d}
                </span>
                {list.length > 0 && (
                  <>
                    <span className="hidden sm:flex flex-col gap-0.5 mt-1 min-w-0">
                      {list.slice(0, 2).map((a) => (
                        <span key={a.id} className="flex items-center gap-1 text-[11px] text-[#49372B] truncate">
                          <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', toneDot[statusToneOf(a.status)])} aria-hidden />
                          <span className="truncate">{a.time.replace(':00', '')} {a.name.split(' ')[0]}</span>
                        </span>
                      ))}
                      {list.length > 2 && <span className="text-[11px] text-[#76685C]">+{list.length - 2} more</span>}
                    </span>
                    <span className="sm:hidden mt-auto text-[11px] font-semibold text-[#8F6526]">{list.length}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="px-5 pt-5 pb-3 border-b border-[#F0E7DA]">
          <h2 className="font-sans text-base font-semibold">{selected === todayStr ? 'Today' : formatBookingDate(selected)}</h2>
          <p className="text-sm text-[#76685C]">
            {dayList.length} appointment{dayList.length === 1 ? '' : 's'}
          </p>
        </div>
        {dayList.length === 0 ? (
          <EmptyState icon={CalendarDays} title="Nothing booked" description="No appointments on this date." />
        ) : (
          <ul className="divide-y divide-[#F0E7DA]">
            {dayList.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={() => onOpen(a.id)} className="w-full text-left px-5 py-3 hover:bg-[#FDFBF7] flex items-start gap-3 cursor-pointer">
                  <span className="w-16 shrink-0 text-sm font-semibold tabular-nums text-[#2B1A12]">{a.time}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-[#2B1A12] truncate">{a.name}</span>
                    <span className="block text-[13px] text-[#76685C] truncate">{a.service}</span>
                  </span>
                  <StatusBadge status={a.status} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
