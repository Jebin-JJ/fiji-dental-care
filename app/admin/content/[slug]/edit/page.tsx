"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { toast } from 'sonner';
import { Save, ExternalLink, RotateCcw, Upload, ChevronDown, Undo2, ImageIcon } from 'lucide-react';
import { getCmsPage, mergeCmsContent, type CmsField, type CmsGroup } from '@/lib/cms-schema';
import { Button, ButtonLink, Card, PageHeader, Input, Textarea, ErrorState, Skeleton } from '@/components/admin/ui';
import { adminFetch } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const MAX_FIELD_LENGTH = 5000; // matches the content API

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function EditContentPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = getCmsPage(slug);

  const [form, setForm] = useState<Record<string, string>>(page?.defaults ?? {});
  const [saved, setSaved] = useState<Record<string, string>>(page?.defaults ?? {});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const load = useCallback(async () => {
    if (!page) return setLoading(false);
    setLoading(true);
    setLoadError(null);
    const res = await adminFetch<{ content: Record<string, string> }>(`/api/admin/content/${slug}`);
    if (res.ok && res.data) {
      const merged = mergeCmsContent(res.data.content, page.defaults);
      setForm(merged);
      setSaved(merged);
    } else {
      setLoadError(res.error);
    }
    setLoading(false);
  }, [slug, page]);

  useEffect(() => {
    load();
  }, [load]);

  const changedKeys = useMemo(() => Object.keys(form).filter((k) => form[k] !== saved[k]), [form, saved]);
  const isDirty = changedKeys.length > 0;

  // Warn before leaving with unsaved edits
  useEffect(() => {
    if (!isDirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isDirty]);

  const save = useCallback(async () => {
    if (!page || !isDirty || saving) return;
    setSaving(true);
    const res = await adminFetch<{ content: Record<string, string> }>(`/api/admin/content/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok && res.data) {
      const merged = mergeCmsContent(res.data.content, page.defaults);
      setForm(merged);
      setSaved(merged);
      toast.success('Saved. Your changes are live on the website.');
    } else {
      toast.error(res.error);
    }
  }, [page, isDirty, saving, slug, form]);

  // Ctrl/Cmd + S saves
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [save]);

  if (!page) {
    return (
      <div className="space-y-4 max-w-xl">
        <PageHeader title="Page not found" back={{ href: '/admin/content', label: 'Website content' }} />
        <ErrorState message="This page isn’t editable. Choose a page from the Website content list." />
      </div>
    );
  }

  const setField = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));
  const groupChanged = (g: CmsGroup) => g.fields.some((f) => form[f.key] !== saved[f.key]);
  const groupCustomised = (g: CmsGroup) => g.fields.some((f) => (form[f.key] ?? '') !== (page.defaults[f.key] ?? ''));
  const isOpen = (g: CmsGroup) => open[g.title] ?? true;

  return (
    <div className="space-y-5 pb-24">
      <PageHeader
        back={{ href: '/admin/content', label: 'Website content' }}
        title={page.title}
        description={page.description}
        actions={
          <ButtonLink href={page.publicPath} variant="secondary" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" /> Preview live page
          </ButtonLink>
        }
      />

      {loadError && <ErrorState message={`${loadError} The default text is shown below.`} onRetry={load} />}

      <div className="grid grid-cols-1 lg:grid-cols-[14rem_1fr] gap-6 items-start">
        {/* Section navigation */}
        <nav aria-label="Page sections" className="hidden lg:block sticky top-24">
          <p className="text-[13px] font-medium text-[#76685C] mb-2 px-2">Sections</p>
          <ul className="space-y-0.5">
            {page.groups.map((g) => (
              <li key={g.title}>
                <a
                  href={`#section-${slugify(g.title)}`}
                  onClick={() => setOpen((o) => ({ ...o, [g.title]: true }))}
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-sm text-[#49372B] hover:bg-white hover:text-[#2B1A12]"
                >
                  <span className="truncate">{g.title}</span>
                  {groupChanged(g) && <span className="w-2 h-2 rounded-full bg-[#D18B28] shrink-0" title="Unsaved changes" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 px-2 flex gap-3 text-[13px]">
            <button type="button" className="text-[#8F6526] hover:underline cursor-pointer" onClick={() => setOpen(Object.fromEntries(page.groups.map((g) => [g.title, true])))}>
              Expand all
            </button>
            <button type="button" className="text-[#8F6526] hover:underline cursor-pointer" onClick={() => setOpen(Object.fromEntries(page.groups.map((g) => [g.title, false])))}>
              Collapse all
            </button>
          </div>
        </nav>

        <div className="space-y-4 min-w-0 max-w-3xl">
          {loading
            ? [1, 2].map((i) => <Skeleton key={i} className="h-64 rounded-xl" />)
            : page.groups.map((g) => (
                <Card key={g.title} id={`section-${slugify(g.title)}`} className="scroll-mt-24">
                  <div className="flex items-center gap-3 px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setOpen((o) => ({ ...o, [g.title]: !isOpen(g) }))}
                      aria-expanded={isOpen(g)}
                      className="flex-1 flex items-center gap-2 text-left cursor-pointer"
                    >
                      <ChevronDown className={cn('w-4 h-4 text-[#76685C] transition-transform', !isOpen(g) && '-rotate-90')} aria-hidden />
                      <span className="text-base font-semibold text-[#2B1A12]">{g.title}</span>
                      <span className="text-[13px] text-[#76685C]">
                        {g.fields.length} field{g.fields.length === 1 ? '' : 's'}
                      </span>
                      {groupChanged(g) && <span className="text-xs font-medium text-[#8E560E] bg-[#FDF1DC] px-2 py-0.5 rounded-full">Unsaved</span>}
                    </button>
                    {groupChanged(g) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setForm((p) => ({ ...p, ...Object.fromEntries(g.fields.map((f) => [f.key, saved[f.key] ?? ''])) }))}
                        title="Undo unsaved edits in this section"
                      >
                        <Undo2 className="w-3.5 h-3.5" /> Undo
                      </Button>
                    )}
                    {groupCustomised(g) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setForm((p) => ({ ...p, ...Object.fromEntries(g.fields.map((f) => [f.key, page.defaults[f.key] ?? ''])) }))}
                        title="Put back the original website text for this section"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reset section
                      </Button>
                    )}
                  </div>
                  {isOpen(g) && (
                    <div className="px-5 pb-5 pt-1 space-y-5 border-t border-[#F0E7DA]">
                      {g.fields.map((field) => (
                        <FieldEditor
                          key={field.key}
                          field={field}
                          value={form[field.key] ?? ''}
                          defaultValue={page.defaults[field.key] ?? ''}
                          changed={form[field.key] !== saved[field.key]}
                          onChange={(v) => setField(field.key, v)}
                        />
                      ))}
                    </div>
                  )}
                </Card>
              ))}
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="fixed bottom-0 inset-x-0 lg:left-auto z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex justify-end">
          <div className="pointer-events-auto flex items-center gap-3 bg-white border border-[#E6D9C5] shadow-lg rounded-xl px-4 py-3">
            <p className="text-sm text-[#49372B]" aria-live="polite">
              {isDirty ? `${changedKeys.length} unsaved change${changedKeys.length === 1 ? '' : 's'}` : 'All changes saved'}
            </p>
            {isDirty && (
              <Button variant="ghost" size="sm" onClick={() => setForm(saved)} disabled={saving}>
                Discard
              </Button>
            )}
            <Button onClick={save} disabled={!isDirty} loading={saving} title="Save (Ctrl+S)">
              {!saving && <Save className="w-4 h-4" />} Save changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldEditor({
  field,
  value,
  defaultValue,
  changed,
  onChange,
}: {
  field: CmsField;
  value: string;
  defaultValue: string;
  changed: boolean;
  onChange: (value: string) => void;
}) {
  const id = `cms-${field.key}`;
  const isDefault = value === defaultValue;
  const tooLong = value.length > MAX_FIELD_LENGTH;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <label htmlFor={id} className="text-sm font-medium text-[#2B1A12] flex items-center gap-2">
          {field.label}
          {changed && <span className="w-1.5 h-1.5 rounded-full bg-[#D18B28]" title="Unsaved" aria-label="unsaved" />}
        </label>
        {!isDefault && (
          <button
            type="button"
            onClick={() => onChange(defaultValue)}
            className="text-[13px] text-[#76685C] hover:text-[#2B1A12] inline-flex items-center gap-1 cursor-pointer"
            title="Put back the original website text"
          >
            <RotateCcw className="w-3 h-3" /> Use original
          </button>
        )}
      </div>

      {field.type === 'textarea' ? (
        <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} className="min-h-[120px]" />
      ) : field.type === 'image' ? (
        <ImageField id={id} value={value} onChange={onChange} />
      ) : (
        <Input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      )}

      <div className="flex justify-between gap-3 mt-1.5 text-[13px] text-[#76685C]">
        <span>
          {field.help}
          {value.trim() === '' && <span className="block">Left blank, the original text is shown on the website.</span>}
        </span>
        {field.type === 'textarea' && (
          <span className={cn('tabular-nums shrink-0', tooLong && 'text-[#A33636] font-medium')}>
            {value.length}/{MAX_FIELD_LENGTH}
          </span>
        )}
      </div>
    </div>
  );
}

function ImageField({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Choose an image file (JPG, PNG or WebP).');
    if (file.size > MAX_UPLOAD_BYTES) return toast.error('That image is larger than 5 MB.');
    setUploading(true);
    const body = new FormData();
    body.append('file', file);
    const res = await adminFetch<{ url: string }>('/api/admin/upload', { method: 'POST', body });
    setUploading(false);
    if (res.ok && res.data?.url) {
      onChange(res.data.url);
      toast.success('Image uploaded. Save to publish it.');
    } else toast.error(res.error);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start">
      <div className="w-full sm:w-44 aspect-[4/3] rounded-lg border border-[#E6D9C5] overflow-hidden bg-[#FBF7F0] shrink-0 flex items-center justify-center">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="w-8 h-8 text-[#C9B9A2]" aria-hidden />
        )}
      </div>
      <div className="flex-1 w-full space-y-2">
        <Input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/photo.jpg" />
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={handleFile} className="hidden" />
        <Button type="button" variant="secondary" size="sm" onClick={() => fileRef.current?.click()} loading={uploading}>
          {!uploading && <Upload className="w-4 h-4" />} {uploading ? 'Uploading…' : 'Upload new image'}
        </Button>
      </div>
    </div>
  );
}
