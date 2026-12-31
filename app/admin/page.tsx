import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { clinicNow, slotsForDate, slotToMinutes } from '@/lib/booking';
import { formatBookingDate, formatDateTime } from '@/lib/admin-client';
import { Card, CardHeader, StatCard, StatusBadge, ButtonLink, EmptyState } from '@/components/admin/ui-base';
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  BadgeCheck,
  MessageSquare,
  BookOpen,
  Plus,
  CalendarClock,
  XCircle,
  Inbox,
  ArrowRight,
  Stethoscope,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const STATUS_ROWS = [
  { key: 'Pending', icon: Clock, bar: 'bg-[#D18B28]', hint: 'Waiting for the clinic to confirm' },
  { key: 'Confirmed', icon: BadgeCheck, bar: 'bg-[#8F6526]', hint: 'Booked and confirmed with the patient' },
  { key: 'Completed', icon: CheckCircle2, bar: 'bg-[#21865A]', hint: 'Visit has taken place' },
  { key: 'Cancelled', icon: XCircle, bar: 'bg-[#C74747]', hint: 'Slot released' },
] as const;

export default async function AdminDashboardPage() {
  const today = clinicNow();

  const [statusGroups, newEnquiries, blogGroups, recentAppointments, recentEnquiries, todayAppointments, upcomingRaw, serviceGroups] =
    await Promise.all([
      prisma.appointment.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.enquiry.count({ where: { status: 'New' } }),
      prisma.blogPost.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.appointment.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.appointment.findMany({ where: { date: today.date, status: { not: 'Cancelled' } } }),
      prisma.appointment.findMany({
        where: { date: { gte: today.date }, status: { in: ['Pending', 'Confirmed'] } },
        orderBy: { date: 'asc' },
        take: 60,
      }),
      prisma.appointment.groupBy({ by: ['service'], _count: { _all: true } }),
    ]);

  const countOf = (s: string) => statusGroups.find((g) => g.status === s)?._count._all ?? 0;
  const totalAppointments = statusGroups.reduce((n, g) => n + g._count._all, 0);
  const totalPosts = blogGroups.reduce((n, g) => n + g._count._all, 0);
  const postsOf = (s: string) => blogGroups.find((g) => g.status === s)?._count._all ?? 0;

  // Today's chair schedule: every bookable slot, with the booking in it (if any)
  const todaySlots = slotsForDate(today.date).map((time) => ({
    time,
    booking: todayAppointments.find((a) => a.time === time) ?? null,
    past: slotToMinutes(time) + 60 <= today.minutes,
  }));
  const bookedToday = todaySlots.filter((s) => s.booking).length;

  // Upcoming visits in true date-then-time order (time is stored as "4:00 PM")
  const upcoming = upcomingRaw
    .filter((a) => a.date > today.date || slotToMinutes(a.time) >= today.minutes)
    .sort((a, b) => (a.date === b.date ? slotToMinutes(a.time) - slotToMinutes(b.time) : a.date < b.date ? -1 : 1))
    .slice(0, 6);

  const services = serviceGroups
    .map((g) => ({ name: g.service, count: g._count._all }))
    .sort((a, b) => b.count - a.count);
  const topServices = services.slice(0, 5);
  const otherServices = services.slice(5).reduce((n, s) => n + s.count, 0);
  const maxService = Math.max(1, ...topServices.map((s) => s.count), otherServices);
  const maxStatus = Math.max(1, ...STATUS_ROWS.map((r) => countOf(r.key)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-[#76685C]">{formatBookingDate(today.date)}</p>
          <h1 className="font-serif text-[1.75rem] leading-tight text-[#2B1A12] mt-0.5">Clinic overview</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/admin/appointments?status=Pending" variant="primary">
            <Clock className="w-4 h-4" /> Review pending ({countOf('Pending')})
          </ButtonLink>
          <ButtonLink href="/admin/blog/new" variant="secondary">
            <Plus className="w-4 h-4" /> New blog post
          </ButtonLink>
        </div>
      </div>

      {/* Today at the clinic — the chair schedule */}
      <section aria-labelledby="today-heading" className="rounded-xl bg-[#2B1A12] text-[#E9DCC8] overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 pt-5">
          <h2 id="today-heading" className="font-serif text-xl text-[#FFF8ED]">
            Today at the clinic
          </h2>
          <p className="text-sm text-[#CDB99E]">
            {todaySlots.length === 0
              ? 'No bookable slots today'
              : `${bookedToday} of ${todaySlots.length} slots booked`}
          </p>
        </div>
        {todaySlots.length === 0 ? (
          <p className="px-5 pb-5 pt-3 text-sm text-[#CDB99E]">The clinic has no appointment slots on this day.</p>
        ) : (
          <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-white/10 mt-4 border-t border-white/10">
            {todaySlots.map((slot) => (
              <li key={slot.time} className={`bg-[#2B1A12] px-5 py-4 ${slot.past ? 'opacity-60' : ''}`}>
                <p className="text-sm font-semibold tabular-nums text-[#E8C77E]">{slot.time}</p>
                {slot.booking ? (
                  <Link href={`/admin/appointments/${slot.booking.id}`} className="group block mt-1.5">
                    <span className="block text-[15px] font-medium text-[#FFF8ED] group-hover:underline truncate">
                      {slot.booking.name}
                    </span>
                    <span className="block text-[13px] text-[#CDB99E] truncate">{slot.booking.service}</span>
                    <span className="inline-flex items-center gap-1.5 mt-2 text-xs text-[#E9DCC8]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${slot.booking.status === 'Pending' ? 'bg-[#D18B28]' : slot.booking.status === 'Completed' ? 'bg-[#21865A]' : 'bg-[#E8C77E]'}`}
                        aria-hidden
                      />
                      {slot.booking.status}
                    </span>
                  </Link>
                ) : (
                  <p className="mt-1.5 text-[15px] text-[#9C8670]">{slot.past ? 'Passed, not booked' : 'Open'}</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <StatCard label="Total appointments" value={totalAppointments} icon={CalendarDays} href="/admin/appointments" hint="All time" />
        <StatCard label="Pending" value={countOf('Pending')} icon={Clock} tone="warning" href="/admin/appointments?status=Pending" hint="Need confirming" />
        <StatCard label="Confirmed" value={countOf('Confirmed')} icon={BadgeCheck} tone="gold" href="/admin/appointments?status=Confirmed" hint="Booked in" />
        <StatCard label="Completed" value={countOf('Completed')} icon={CheckCircle2} tone="success" href="/admin/appointments?status=Completed" hint="Visits done" />
        <StatCard label="New enquiries" value={newEnquiries} icon={MessageSquare} tone="warning" href="/admin/enquiries?status=New" hint="Not yet answered" />
        <StatCard
          label="Blog posts"
          value={totalPosts}
          icon={BookOpen}
          href="/admin/blog"
          hint={`${postsOf('Published')} published · ${postsOf('Draft')} drafts`}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Upcoming */}
        <Card className="xl:col-span-2">
          <CardHeader
            title="Upcoming appointments"
            description="Pending and confirmed visits, soonest first"
            icon={CalendarClock}
            action={
              <Link href="/admin/appointments" className="text-sm font-medium text-[#8F6526] hover:underline inline-flex items-center gap-1 shrink-0">
                All appointments <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </Link>
            }
          />
          {upcoming.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No upcoming appointments" description="New bookings from the website will appear here." />
          ) : (
            <ul className="divide-y divide-[#F0E7DA] border-t border-[#F0E7DA]">
              {upcoming.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/appointments/${a.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-[#FBF7F0]">
                    <div className="w-24 shrink-0">
                      <p className="text-sm font-semibold text-[#2B1A12]">
                        {a.date === today.date ? 'Today' : formatBookingDate(a.date, true).replace(/ \d{4}$/, '')}
                      </p>
                      <p className="text-[13px] text-[#76685C] tabular-nums">{a.time}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#2B1A12] truncate">{a.name}</p>
                      <p className="text-[13px] text-[#76685C] truncate">{a.service}</p>
                    </div>
                    <StatusBadge status={a.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Status overview */}
        <Card>
          <CardHeader title="Appointment status" description={`All ${totalAppointments} appointments by status`} />
          <ul className="px-5 pb-5 space-y-4">
            {STATUS_ROWS.map((row) => {
              const n = countOf(row.key);
              const Icon = row.icon;
              const pct = totalAppointments ? Math.round((n / totalAppointments) * 100) : 0;
              return (
                <li key={row.key}>
                  <Link href={`/admin/appointments?status=${row.key}`} className="block group" title={`${row.key}: ${n} (${pct}%) — ${row.hint}`}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-2 font-medium text-[#2B1A12] group-hover:underline">
                        <Icon className="w-4 h-4 text-[#76685C]" aria-hidden /> {row.key}
                      </span>
                      <span className="tabular-nums text-[#49372B]">
                        {n} <span className="text-[#76685C]">· {pct}%</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 rounded bg-[#F4ECDF] overflow-hidden" aria-hidden>
                      <div className={`h-full rounded ${row.bar}`} style={{ width: `${(n / maxStatus) * 100}%` }} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent appointments */}
        <Card>
          <CardHeader title="Latest booking requests" description="Most recently received" icon={CalendarDays} />
          {recentAppointments.length === 0 ? (
            <EmptyState title="No bookings yet" />
          ) : (
            <ul className="divide-y divide-[#F0E7DA] border-t border-[#F0E7DA]">
              {recentAppointments.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/appointments/${a.id}`} className="block px-5 py-3 hover:bg-[#FBF7F0]">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[#2B1A12] truncate">{a.name}</p>
                      <StatusBadge status={a.status} />
                    </div>
                    <p className="text-[13px] text-[#76685C] truncate mt-0.5">
                      {a.service} · for {formatBookingDate(a.date, false)}, {a.time}
                    </p>
                    <p className="text-xs text-[#9C8E80] mt-0.5">Received {formatDateTime(a.createdAt)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Recent enquiries */}
        <Card>
          <CardHeader
            title="Latest enquiries"
            description="Messages from the contact form"
            icon={MessageSquare}
            action={
              <Link href="/admin/enquiries" className="text-sm font-medium text-[#8F6526] hover:underline shrink-0">
                View all
              </Link>
            }
          />
          {recentEnquiries.length === 0 ? (
            <EmptyState icon={Inbox} title="No enquiries yet" />
          ) : (
            <ul className="divide-y divide-[#F0E7DA] border-t border-[#F0E7DA]">
              {recentEnquiries.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/enquiries/${e.id}`} className="block px-5 py-3 hover:bg-[#FBF7F0]">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[#2B1A12] truncate">{e.name}</p>
                      <StatusBadge status={e.status} />
                    </div>
                    <p className="text-[13px] text-[#49372B] truncate mt-0.5">{e.subject}</p>
                    <p className="text-xs text-[#9C8E80] mt-0.5">{formatDateTime(e.createdAt)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Bookings by treatment */}
        <Card>
          <CardHeader title="Bookings by treatment" description="All appointments, most requested first" icon={Stethoscope} />
          {topServices.length === 0 ? (
            <EmptyState title="No bookings yet" />
          ) : (
            <ul className="px-5 pb-5 space-y-3.5">
              {[...topServices, ...(otherServices ? [{ name: 'Other treatments', count: otherServices }] : [])].map((s) => (
                <li key={s.name} title={`${s.name}: ${s.count}`}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#2B1A12] truncate">{s.name}</span>
                    <span className="tabular-nums text-[#49372B]">{s.count}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded bg-[#F4ECDF] overflow-hidden" aria-hidden>
                    <div className="h-full rounded bg-[#8F6526]" style={{ width: `${(s.count / maxService) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader title="Quick actions" />
        <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { href: '/admin/appointments', icon: CalendarDays, label: 'Manage appointments', hint: 'Confirm, complete or cancel' },
            { href: '/admin/appointments/availability', icon: CalendarClock, label: 'Check availability', hint: 'See free slots by day' },
            { href: '/admin/enquiries', icon: MessageSquare, label: 'Answer enquiries', hint: `${newEnquiries} new` },
            { href: '/admin/content', icon: BookOpen, label: 'Edit website text', hint: 'Pages and images' },
          ].map((q) => {
            const Icon = q.icon;
            return (
              <Link key={q.href} href={q.href} className="flex items-center gap-3 rounded-lg border border-[#E6D9C5] px-4 py-3 hover:border-[#C99B4E] hover:bg-[#FBF7F0]">
                <span className="w-9 h-9 rounded-lg bg-[#F6EBD6] text-[#8F6526] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-[#2B1A12]">{q.label}</span>
                  <span className="block text-[13px] text-[#76685C] truncate">{q.hint}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
