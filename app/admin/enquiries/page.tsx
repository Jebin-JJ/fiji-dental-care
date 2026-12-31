"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Download, Trash2, ExternalLink, Phone, Mail, Hash, CalendarPlus, FilterX, MessageSquare } from 'lucide-react';
import {
  Button,
  ButtonLink,
  Card,
  PageHeader,
  SegmentedTabs,
  SearchInput,
  FilterSelect,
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
} from '@/components/admin/ui';
import { type Enquiry, useEnquiryStatus, EnquiryStatusPicker, ReplyButton } from '@/components/admin/enquiry-parts';
import { ContactActions } from '@/components/admin/appointment-parts';
import { adminFetch, formatDateTime, phoneDigits, timeAgo } from '@/lib/admin-client';

type StatusFilter = 'ALL' | 'New' | 'In Progress' | 'Resolved';
const PAGE_SIZE = 15;

export default function EnquiriesAdminPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [status, setStatus] = useState<StatusFilter>('ALL');
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('ALL');
  const [sort, setSort] = useState<'NEWEST' | 'OLDEST'>('NEWEST');
  const [page, setPage] = useState(1);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('status');
    if (s === 'New' || s === 'In Progress' || s === 'Resolved') setStatus(s);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch<{ enquiries: Enquiry[] }>('/api/admin/enquiries');
    if (res.ok && res.data) setEnquiries(res.data.enquiries);
    else setError(res.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => setPage(1), [status, search, period, sort]);

  const baseFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, '');
    const days = period === '7' ? 7 : period === '30' ? 30 : period === '90' ? 90 : 0;
    const cutoff = days ? Date.now() - days * 86400000 : 0;
    return enquiries.filter((e) => {
      if (cutoff && new Date(e.createdAt).getTime() < cutoff) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.enquiryId.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q) ||
        (qDigits.length >= 3 && e.phone.replace(/\D/g, '').includes(qDigits))
      );
    });
  }, [enquiries, search, period]);

  const filtered = useMemo(() => {
    const list = status === 'ALL' ? baseFiltered : baseFiltered.filter((e) => e.status === status);
    return [...list].sort((a, b) => (sort === 'NEWEST' ? b.createdAt.localeCompare(a.createdAt) : a.createdAt.localeCompare(b.createdAt)));
  }, [baseFiltered, status, sort]);

  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selected = enquiries.find((e) => e.id === selectedId) ?? null;
  const replace = (u: Enquiry) => setEnquiries((prev) => prev.map((e) => (e.id === u.id ? u : e)));
  const { busy, setStatus: changeStatus } = useEnquiryStatus(replace);
  const filtersActive = !!(search || period !== 'ALL');

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await adminFetch(`/api/admin/enquiries/${deleteTarget.id}`, { method: 'DELETE' });
    setDeleting(false);
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      if (selectedId === deleteTarget.id) setSelectedId(null);
      toast.success(`Enquiry ${deleteTarget.enquiryId} deleted`);
      setDeleteTarget(null);
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Enquiries"
        description="Messages sent through the website’s contact form. Open one to read it in full, reply and set its status."
        actions={
          <Button variant="secondary" onClick={() => window.open('/api/admin/export/enquiries', '_blank')}>
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        }
      />

      {error && <ErrorState message={error} onRetry={load} />}

      <SegmentedTabs
        label="Filter by status"
        value={status}
        onChange={setStatus}
        options={[
          { value: 'ALL', label: 'All', count: baseFiltered.length },
          { value: 'New', label: 'New', count: baseFiltered.filter((e) => e.status === 'New').length },
          { value: 'In Progress', label: 'In progress', count: baseFiltered.filter((e) => e.status === 'In Progress').length },
          { value: 'Resolved', label: 'Resolved', count: baseFiltered.filter((e) => e.status === 'Resolved').length },
        ]}
      />

      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          <SearchInput
            className="sm:col-span-2 lg:col-span-6"
            value={search}
            onChange={setSearch}
            placeholder="Name, enquiry ID, phone, email, subject or message"
          />
          <FilterSelect
            className="lg:col-span-3"
            label="Received"
            value={period}
            onChange={setPeriod}
            options={[
              { value: 'ALL', label: 'Any time' },
              { value: '7', label: 'Last 7 days' },
              { value: '30', label: 'Last 30 days' },
              { value: '90', label: 'Last 90 days' },
            ]}
          />
          <FilterSelect
            className="lg:col-span-3"
            label="Sort by"
            value={sort}
            onChange={(v) => setSort(v as 'NEWEST' | 'OLDEST')}
            options={[
              { value: 'NEWEST', label: 'Newest first' },
              { value: 'OLDEST', label: 'Oldest first' },
            ]}
          />
        </div>
        {filtersActive && (
          <div className="mt-3 flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setPeriod('ALL'); }}>
              <FilterX className="w-4 h-4" /> Clear filters
            </Button>
          </div>
        )}
      </Card>

      <Card className="overflow-hidden">
        {loading ? (
          <LoadingRows rows={6} />
        ) : filtered.length === 0 ? (
          enquiries.length === 0 ? (
            <EmptyState icon={MessageSquare} title="No enquiries yet" description="Messages sent from the contact page will appear here." />
          ) : (
            <EmptyState
              title="No enquiries match these filters"
              description="Try another status, time range or search term."
              action={
                <Button variant="secondary" onClick={() => { setSearch(''); setPeriod('ALL'); setStatus('ALL'); }}>
                  Show all enquiries
                </Button>
              }
            />
          )
        ) : (
          <>
            <DataTable className="hidden md:block">
              <thead>
                <tr>
                  <Th>From</Th>
                  <Th>Subject and message</Th>
                  <Th sortable sorted={sort === 'NEWEST' ? 'desc' : 'asc'} onSort={() => setSort(sort === 'NEWEST' ? 'OLDEST' : 'NEWEST')}>
                    Received
                  </Th>
                  <Th>Status</Th>
                  <Th className="text-right">Actions</Th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((e) => (
                  <tr key={e.id} className={`hover:bg-[#FDFBF7] cursor-pointer ${e.status === 'New' ? 'bg-[#FFFCF6]' : ''}`} onClick={() => setSelectedId(e.id)}>
                    <Td className="whitespace-nowrap">
                      <p className={`text-[#2B1A12] ${e.status === 'New' ? 'font-semibold' : 'font-medium'}`}>{e.name}</p>
                      <p className="text-[13px] text-[#76685C] tabular-nums">{e.enquiryId}</p>
                      <p className="text-[13px] text-[#76685C]">{e.phone}</p>
                    </Td>
                    <Td className="max-w-[28rem]">
                      <p className="font-medium text-[#2B1A12] truncate">{e.subject}</p>
                      <p className="text-[13px] text-[#76685C] line-clamp-2">{e.message}</p>
                    </Td>
                    <Td className="whitespace-nowrap">
                      <p className="text-[#2B1A12]">{timeAgo(e.createdAt)}</p>
                      <p className="text-[13px] text-[#76685C]">{formatDateTime(e.createdAt)}</p>
                    </Td>
                    <Td>
                      <StatusBadge status={e.status} label={e.status === 'In Progress' ? 'In progress' : undefined} />
                    </Td>
                    <Td className="text-right whitespace-nowrap" onClick={(ev) => ev.stopPropagation()}>
                      <div className="inline-flex items-center gap-1.5">
                        <Button size="sm" variant="secondary" onClick={() => setSelectedId(e.id)}>
                          View
                        </Button>
                        <Button size="sm" variant="danger-outline" aria-label={`Delete enquiry from ${e.name}`} title="Delete enquiry" onClick={() => setDeleteTarget(e)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </DataTable>

            <ul className="md:hidden divide-y divide-[#F0E7DA]">
              {pageItems.map((e) => (
                <li key={e.id}>
                  <button type="button" onClick={() => setSelectedId(e.id)} className="w-full text-left px-4 py-3.5 hover:bg-[#FDFBF7]">
                    <div className="flex items-start justify-between gap-3">
                      <p className={`text-[#2B1A12] truncate ${e.status === 'New' ? 'font-semibold' : 'font-medium'}`}>{e.name}</p>
                      <StatusBadge status={e.status} label={e.status === 'In Progress' ? 'In progress' : undefined} />
                    </div>
                    <p className="text-sm text-[#2B1A12] truncate mt-0.5">{e.subject}</p>
                    <p className="text-[13px] text-[#76685C] line-clamp-2">{e.message}</p>
                    <p className="text-xs text-[#9C8E80] mt-1">
                      {e.enquiryId} · {timeAgo(e.createdAt)}
                    </p>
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

      {selected && (
        <Drawer
          open
          onClose={() => setSelectedId(null)}
          title={selected.subject}
          subtitle={
            <span className="inline-flex items-center gap-2">
              <StatusBadge status={selected.status} label={selected.status === 'In Progress' ? 'In progress' : undefined} />
              <span className="tabular-nums">{selected.enquiryId}</span>
            </span>
          }
          footer={
            <>
              <ButtonLink href={`/admin/enquiries/${selected.id}`} variant="secondary" size="sm">
                <ExternalLink className="w-4 h-4" /> Open full page
              </ButtonLink>
              <Button variant="danger-outline" size="sm" className="ml-auto" onClick={() => setDeleteTarget(selected)}>
                <Trash2 className="w-4 h-4" /> Delete
              </Button>
            </>
          }
        >
          <div className="space-y-6">
            <section>
              <h3 className="text-sm font-semibold font-sans mb-2">Message</h3>
              <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-[#2B1A12] bg-[#FBF7F0] border border-[#F0E7DA] rounded-lg p-4">{selected.message}</p>
            </section>
            <section>
              <h3 className="text-sm font-semibold font-sans mb-2">Status</h3>
              <EnquiryStatusPicker enquiry={selected} busy={busy} onChange={(s) => changeStatus(selected, s)} />
            </section>
            <section>
              <h3 className="text-sm font-semibold font-sans mb-1">From</h3>
              <dl className="mb-3">
                <DetailRow label="Name">{selected.name}</DetailRow>
                <DetailRow label="Phone" icon={Phone}>
                  <a href={`tel:${phoneDigits(selected.phone)}`} className="hover:underline tabular-nums">{selected.phone}</a>
                </DetailRow>
                <DetailRow label="Email" icon={Mail}>
                  <a href={`mailto:${selected.email}`} className="hover:underline">{selected.email}</a>
                </DetailRow>
              </dl>
              <div className="flex flex-wrap gap-2">
                <ReplyButton enquiry={selected} onReplied={() => selected.status === 'New' && changeStatus(selected, 'In Progress')} />
                <ContactActions name={selected.name} phone={selected.phone} email={selected.email} subject={`Re: ${selected.subject}`} />
              </div>
              {selected.status === 'New' && (
                <p className="text-[13px] text-[#76685C] mt-2">Replying by email moves this enquiry to In progress.</p>
              )}
            </section>
            <dl className="text-[13px] text-[#76685C] space-y-1">
              <div className="flex gap-2"><Hash className="w-3.5 h-3.5 mt-0.5" aria-hidden /><dt>Received</dt><dd className="text-[#49372B]">{formatDateTime(selected.createdAt)}</dd></div>
              <div className="flex gap-2"><CalendarPlus className="w-3.5 h-3.5 mt-0.5" aria-hidden /><dt>Last updated</dt><dd className="text-[#49372B]">{formatDateTime(selected.updatedAt)}</dd></div>
            </dl>
          </div>
        </Drawer>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete this enquiry?"
        confirmLabel="Delete enquiry"
        description={
          deleteTarget && (
            <>
              <p>
                The message from <strong>{deleteTarget.name}</strong> (“{deleteTarget.subject}”) will be permanently removed.
              </p>
              <p className="mt-2 text-[#76685C]">This can’t be undone. To keep it, mark it as resolved instead.</p>
            </>
          )
        }
      />
    </div>
  );
}
