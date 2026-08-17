"use client";

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { PromoPopupLayout } from '@/components/shared/promo-popup-layout';
import { Image as ImageIcon, Trash2, Upload, Loader2, Eye } from 'lucide-react';

interface OfferFormProps {
  initialData?: any;
}

export function OfferForm({ initialData }: OfferFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    offerText: initialData?.offerText || '',
    buttonText: initialData?.buttonText || 'Book Appointment',
    buttonUrl: initialData?.buttonUrl || '/appointment',
    imageUrl: initialData?.imageUrl || '',
    imageAlt: initialData?.imageAlt || '',
    isActive: initialData?.isActive || false,
    startDate: initialData?.startDate ? new Date(initialData.startDate).toISOString().slice(0, 16) : '',
    endDate: initialData?.endDate ? new Date(initialData.endDate).toISOString().slice(0, 16) : '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      toast.error('File is too large. Max limit is 5MB.');
      return;
    }

    setIsUploading(true);
    const uploaderData = new FormData();
    uploaderData.append('file', file);

    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: uploaderData
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.url) {
          setFormData(prev => ({ ...prev, imageUrl: result.url }));
          toast.success('Image uploaded successfully.');
        } else {
          toast.error(result.error || 'Failed to upload image.');
        }
      } else {
        toast.error('Server upload error.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Network failure uploading image.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({ ...prev, imageUrl: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const url = initialData ? `/api/admin/offers/${initialData.id}` : '/api/admin/offers';
      const method = initialData ? 'PUT' : 'POST';
      
      const payload = {
        ...formData,
        startDate: formData.startDate ? new Date(formData.startDate).toISOString() : null,
        endDate: formData.endDate ? new Date(formData.endDate).toISOString() : null,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        toast.success(`Offer ${initialData ? 'updated' : 'created'} successfully`);
        router.push('/admin/offers');
        router.refresh();
      } else {
        const err = await res.json();
        toast.error(err.error || 'Failed to save offer');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white dark:bg-[#2D2118]/40 border border-border p-6 rounded-2xl">
        <div className="space-y-4">
          
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Offer Title *</label>
            <input 
              required 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              className="w-full p-2 border border-border rounded-lg bg-transparent"
              placeholder="e.g. Special Whitening Offer"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Description</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              className="w-full p-2 border border-border rounded-lg bg-transparent h-24"
              placeholder="Describe the offer details..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Offer Highlight Text</label>
            <input 
              name="offerText" 
              value={formData.offerText} 
              onChange={handleChange} 
              className="w-full p-2 border border-border rounded-lg bg-transparent font-bold text-accent"
              placeholder="e.g. 50% OFF"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Button Text</label>
              <input 
                name="buttonText" 
                value={formData.buttonText} 
                onChange={handleChange} 
                className="w-full p-2 border border-border rounded-lg bg-transparent"
                placeholder="e.g. Book Now"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Button URL</label>
              <input 
                name="buttonUrl" 
                value={formData.buttonUrl} 
                onChange={handleChange} 
                className="w-full p-2 border border-border rounded-lg bg-transparent"
                placeholder="e.g. /appointment"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Promotional Image</label>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleFileUpload} 
              accept="image/png, image/jpeg, image/jpg, image/webp" 
            />
            
            {formData.imageUrl ? (
              <div className="space-y-3">
                <div className="relative w-48 h-32 rounded-lg overflow-hidden border border-border">
                  <Image src={formData.imageUrl} alt="Preview" fill className="object-cover" />
                </div>
                <div className="flex gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                    {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : <Upload className="w-3.5 h-3.5 mr-1" />}
                    Replace Image
                  </Button>
                  <Button type="button" size="sm" variant="destructive" onClick={handleRemoveImage}>
                    <Trash2 className="w-3.5 h-3.5 mr-1" />
                    Remove Image
                  </Button>
                </div>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()} 
                className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-accent transition-colors flex flex-col items-center justify-center gap-2 bg-[#FFF8F0]/30"
              >
                {isUploading ? (
                  <Loader2 className="w-8 h-8 animate-spin text-accent" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-accent" />
                )}
                <span className="text-sm font-medium">{isUploading ? 'Uploading...' : 'Click to Upload Image'}</span>
                <span className="text-xs text-muted-foreground">Supports PNG, JPG, JPEG, WEBP (Max 5MB)</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Image Alt Text</label>
            <input 
              name="imageAlt" 
              value={formData.imageAlt} 
              onChange={handleChange} 
              className="w-full p-2 border border-border rounded-lg bg-transparent"
              placeholder="e.g. Discount dental service promotion banner"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">Start Date (Optional)</label>
              <input 
                type="datetime-local" 
                name="startDate" 
                value={formData.startDate} 
                onChange={handleChange} 
                className="w-full p-2 border border-border rounded-lg bg-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-[#4A3428] dark:text-[#E7D8C9]">End Date (Optional)</label>
              <input 
                type="datetime-local" 
                name="endDate" 
                value={formData.endDate} 
                onChange={handleChange} 
                className="w-full p-2 border border-border rounded-lg bg-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input 
              type="checkbox" 
              id="isActive" 
              name="isActive" 
              checked={formData.isActive} 
              onChange={handleChange}
              className="w-4 h-4 text-accent"
            />
            <label htmlFor="isActive" className="text-sm font-semibold text-[#4A3428] dark:text-[#E7D8C9]">
              Enable this offer (will deactivate any currently active offer)
            </label>
          </div>

        </div>

        <div className="flex justify-between pt-4 border-t border-border">
          <Button type="button" variant="outline" onClick={() => setIsPreviewOpen(true)} className="flex items-center gap-1.5 border-accent text-accent hover:bg-accent/10">
            <Eye className="w-4 h-4" /> Preview Popup
          </Button>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => router.push('/admin/offers')}>Cancel</Button>
            <Button type="submit" disabled={loading || isUploading} className="bg-accent hover:bg-[#8c6b45] text-white">
              {loading ? 'Saving...' : 'Save Offer'}
            </Button>
          </div>
        </div>
      </form>

      <PromoPopupLayout 
        offer={formData} 
        onClose={() => setIsPreviewOpen(false)} 
        isVisible={isPreviewOpen} 
      />
    </>
  );
}
