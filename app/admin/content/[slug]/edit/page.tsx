"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

// Define the schemas for our editable pages
const schemas: Record<string, { label: string, type: 'text' | 'textarea' | 'image' }[]> = {
  home: [
    { label: 'heroTitle', type: 'text' },
    { label: 'heroSubtitle', type: 'text' },
    { label: 'heroDescription', type: 'textarea' },
    { label: 'heroCtaText', type: 'text' },
    { label: 'heroImageUrl', type: 'image' },
    { label: 'servicesHeading', type: 'text' },
    { label: 'servicesDescription', type: 'textarea' },
    { label: 'whyChooseUsHeading', type: 'text' },
  ],
  about: [
    { label: 'title', type: 'text' },
    { label: 'subtitle', type: 'text' },
    { label: 'introduction', type: 'textarea' },
    { label: 'mission', type: 'textarea' },
    { label: 'vision', type: 'textarea' },
    { label: 'mainImage', type: 'image' },
  ],
  services: [
    { label: 'title', type: 'text' },
    { label: 'subtitle', type: 'text' },
    { label: 'description', type: 'textarea' },
  ],
  'meet-the-doctor': [
    { label: 'doctorName', type: 'text' },
    { label: 'qualifications', type: 'text' },
    { label: 'bio', type: 'textarea' },
    { label: 'specializations', type: 'textarea' },
    { label: 'profileImage', type: 'image' },
  ],
  contact: [
    { label: 'title', type: 'text' },
    { label: 'description', type: 'textarea' },
    { label: 'address', type: 'textarea' },
    { label: 'phone', type: 'text' },
    { label: 'email', type: 'text' },
    { label: 'hours', type: 'textarea' },
  ],
  gallery: [
    { label: 'title', type: 'text' },
    { label: 'subtitle', type: 'text' },
    { label: 'description', type: 'textarea' },
  ],
  membership: [
    { label: 'title', type: 'text' },
    { label: 'subtitle', type: 'text' },
    { label: 'description', type: 'textarea' },
  ]
};

export default function EditContentPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const schema = schemas[slug] || [];

  const [formData, setFormData] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/content/${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data.content) {
            setFormData(data.content);
          } else {
            // Initialize with empty strings
            const initial: Record<string, string> = {};
            schema.forEach(field => { initial[field.label] = ''; });
            setFormData(initial);
          }
        }
      } catch (err) {
        toast.error('Failed to load content');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/content/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        toast.success('Content updated successfully');
        router.refresh();
      } else {
        toast.error('Failed to save');
      }
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/content" className="text-muted-foreground hover:text-accent transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold font-serif text-[#2D2118] dark:text-[#E7D8C9] capitalize">
              Edit {slug.replace('-', ' ')}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">Make changes to the public website copy.</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={saving} className="bg-accent hover:bg-[#8c6b45] text-white">
          <Save className="w-4 h-4 mr-2" /> {saving ? 'Saving...' : 'Save Content'}
        </Button>
      </div>

      <div className="bg-white dark:bg-[#2D2118]/40 border border-border p-6 rounded-2xl space-y-6 max-w-3xl">
        {schema.length === 0 ? (
          <p className="text-muted-foreground">No schema defined for this page yet.</p>
        ) : (
          schema.map(field => (
            <div key={field.label}>
              <label className="block text-sm font-semibold mb-2 text-[#2D2118] dark:text-[#E7D8C9] capitalize">
                {field.label.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              {field.type === 'textarea' ? (
                <textarea 
                  name={field.label}
                  value={formData[field.label] || ''}
                  onChange={handleChange}
                  className="w-full p-3 border border-border rounded-xl bg-transparent min-h-[120px]"
                />
              ) : (
                <input 
                  type="text"
                  name={field.label}
                  value={formData[field.label] || ''}
                  onChange={handleChange}
                  className="w-full p-3 border border-border rounded-xl bg-transparent"
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
