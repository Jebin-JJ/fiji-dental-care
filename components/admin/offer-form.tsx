"use client";

import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Upload, Trash2, Eye, ImageIcon, Save } from 'lucide-react';
import { PromoPopupLayout } from '@/components/shared/promo-popup-layout';
import { Button, ButtonLink, Card, CardHeader, Field, Input, Textarea, Toggle, Notice } from '@/components/admin/ui';
import { adminFetch } from '@/lib/admin-client';

export interface OfferRecord {
  id: string;
  title: string;
  description: string | null;
  offerText: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  buttonText: string | null;
  buttonUrl: string | null;
  isActive: boolean;
  startDate: string | null;
  endDate: string | null;
}

/** ISO timestamp → value for <input type="datetime-local"> in the viewer's local time. */
function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function OfferForm({ initialData }: { initialData?: OfferRecord }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: initialData?.title ?? '',
    description: initialData?.description ?? '',
    offerText: initialData?.offerText ?? '',
    buttonText: initialData?.buttonText ?? 'Book Appointment',
    buttonUrl: initialData?.buttonUrl ?? '/appointment',
    imageUrl: initialData?.imageUrl ?? '',
    imageAlt: initialData?.imageAlt ?? '',
    isActive: initialData?.isActive ?? false,
    startDate: toLocalInput(initialData?.startDate),
    endDate: toLocalInput(initialData?.endDate),
  });
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((p) => ({ ...p, [key]: value }));

  const dateError = form.startDate && form.endDate && form.endDate < form.startDate ? 'The end must be after the start.' : null;

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Choose an image file (JPG, PNG or WebP).');
    if (file.size > 5 * 1024 * 1024) return toast.error('That image is larger than 5 MB.');
    setUploading(true);
    const body = new FormData();
    body.append('file', file);
    const res = await adminFetch<{ url: string }>('/api/admin/upload', { method: 'POST', body });
    setUploading(false);
    if (res.ok && res.data?.url) {
      set('imageUrl', res.data.url);
      toast.success('Image uploaded. Save the offer to keep it.');
    } else toast.error(res.error);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.title.trim()) return setError('Give the offer a title.');
    if (dateError) return setError(dateError);
    setSaving(true);
    const res = await adminFetch(initialData ? `/api/admin/offers/${initialData.id}` : '/api/admin/offers', {
      method: initialData ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        startDate: form.startDate ? new Date(form.startDate).toISOString() : null,
        endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
      }),
    });
    setSaving(false);
    if (res.ok) {
      toast.success(initialData ? 'Offer saved' : 'Offer created');
      router.push('/admin/offers');
      router.refresh();
    } else {
      setError(res.error);
    }
  };

  return (
    <>
      <form onSubmit={submit} className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start" noValidate>
        <div className="xl:col-span-2 space-y-5">
          <Card>
            <CardHeader title="Popup content" description="What visitors see when the popup opens." />
            <div className="px-5 pb-5 space-y-4">
              <Field label="Title" htmlFor="offer-title" required>
                <Input id="offer-title" value={form.title} onChange={(e) => set('title', e.target.value)} maxLength={120} placeholder="e.g. Free dental check-up this month" />
              </Field>
              <Field label="Highlight text" htmlFor="offer-text" hint="A short, eye-catching line, such as “20% off” or “Free consultation”.">
                <Input id="offer-text" value={form.offerText} onChange={(e) => set('offerText', e.target.value)} maxLength={200} />
              </Field>
              <Field label="Description" htmlFor="offer-desc">
                <Textarea id="offer-desc" value={form.description} onChange={(e) => set('description', e.target.value)} maxLength={2000} />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Button label" htmlFor="offer-btn">
                  <Input id="offer-btn" value={form.buttonText} onChange={(e) => set('buttonText', e.target.value)} maxLength={60} />
                </Field>
                <Field label="Button link" htmlFor="offer-url" hint="A page such as /appointment, or a full https:// address.">
                  <Input id="offer-url" value={form.buttonUrl} onChange={(e) => set('buttonUrl', e.target.value)} />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Image" description="Optional. JPG, PNG or WebP, up to 5 MB." />
            <div className="px-5 pb-5 flex flex-col sm:flex-row gap-4 items-start">
              <div className="w-full sm:w-48 aspect-[4/3] rounded-lg border border-[#E6D9C5] bg-[#FBF7F0] overflow-hidden flex items-center justify-center shrink-0">
                {form.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.imageUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-[#C9B9A2]" aria-hidden />
                )}
              </div>
              <div className="flex-1 w-full space-y-3">
                <div className="flex flex-wrap gap-2">
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" className="hidden" onChange={upload} />
                  <Button type="button" variant="secondary" size="sm" onClick={() => fileRef.current?.click()} loading={uploading}>
                    {!uploading && <Upload className="w-4 h-4" />} {form.imageUrl ? 'Replace image' : 'Upload image'}
                  </Button>
                  {form.imageUrl && (
                    <Button type="button" variant="danger-outline" size="sm" onClick={() => set('imageUrl', '')}>
                      <Trash2 className="w-4 h-4" /> Remove
                    </Button>
                  )}
                </div>
                <Field label="Image description" htmlFor="offer-alt" hint="Describes the image for screen readers.">
                  <Input id="offer-alt" value={form.imageAlt} onChange={(e) => set('imageAlt', e.target.value)} maxLength={200} />
                </Field>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card>
            <CardHeader title="Visibility" />
            <div className="px-5 pb-5 space-y-4">
              <Toggle
                checked={form.isActive}
                onChange={(v) => set('isActive', v)}
                label="Show on the website"
                description="Only one offer shows at a time. Turning this on switches any other offer off."
              />
              <Field label="Starts" htmlFor="offer-start" hint="Leave empty to start straight away.">
                <Input id="offer-start" type="datetime-local" value={form.startDate} onChange={(e) => set('startDate', e.target.value)} />
              </Field>
              <Field label="Ends" htmlFor="offer-end" hint="Leave empty to keep showing it." error={dateError}>
                <Input id="offer-end" type="datetime-local" value={form.endDate} min={form.startDate || undefined} onChange={(e) => set('endDate', e.target.value)} />
              </Field>
            </div>
          </Card>

          {error && <Notice tone="error">{error}</Notice>}

          <div className="flex flex-wrap gap-2">
            <Button type="submit" loading={saving}>
              {!saving && <Save className="w-4 h-4" />} {initialData ? 'Save offer' : 'Create offer'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => setPreview(true)} disabled={!form.title.trim()}>
              <Eye className="w-4 h-4" /> Preview popup
            </Button>
            <ButtonLink href="/admin/offers" variant="ghost">
              Cancel
            </ButtonLink>
          </div>
        </div>
      </form>

      {/* Rendered outside the admin theme so it looks exactly as on the website */}
      {typeof document !== 'undefined' &&
        createPortal(
          <PromoPopupLayout
            offer={{ ...form, description: form.description || null, offerText: form.offerText || null, imageUrl: form.imageUrl || null, imageAlt: form.imageAlt || null, buttonText: form.buttonText || null, buttonUrl: form.buttonUrl || null }}
            onClose={() => setPreview(false)}
            isVisible={preview}
          />,
          document.body,
        )}
    </>
  );
}
