"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Save, 
  Send, 
  AlertCircle,
  Sparkles,
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  Link2,
  Eye,
  Edit,
  Image as ImageIcon,
  Smile,
  Calendar,
  Trash2,
  Loader2,
  FolderPlus,
  X,
  CheckCircle
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export default function EditBlogPostPage() {
  const router = useRouter();
  const { id } = useParams();
  
  // Blog fields state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('/images/implants after.jpg.jpeg');
  const [imageAltText, setImageAltText] = useState('Fiji Dental Care Featured Image');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [author, setAuthor] = useState('Dr. Ajila Theresita');
  const [status, setStatus] = useState<string>('Draft');
  const [featured, setFeatured] = useState<boolean>(false);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [publishedAt, setPublishedAt] = useState('');

  // Categories list
  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);

  // New Category form state
  const [showNewCatModal, setShowNewCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [catError, setCatError] = useState<string | null>(null);
  const [catSuccessMsg, setCatSuccessMsg] = useState<string | null>(null);
  const [isSavingCat, setIsSavingCat] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSlugDirty, setIsSlugDirty] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEmojiRow, setShowEmojiRow] = useState(false);
  
  // Split view toggle: Edit vs Preview
  const [editorMode, setEditorMode] = useState<'EDIT' | 'PREVIEW'>('EDIT');

  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load categories and post data
  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // 1. Fetch categories
      const catRes = await fetch('/api/admin/blog/categories');
      let catList: Category[] = [];
      if (catRes.ok) {
        const catData = await catRes.json();
        if (catData.success) {
          catList = catData.categories || [];
          setCategories(catList);
        }
      }

      // 2. Fetch post details
      const postRes = await fetch(`/api/admin/blog/${id}`);
      if (postRes.ok) {
        const postData = await postRes.json();
        if (postData.success && postData.post) {
          const p = postData.post;
          setTitle(p.title);
          setSlug(p.slug);
          setExcerpt(p.excerpt);
          setContent(p.content);
          setFeaturedImage(p.featuredImage);
          setImageAltText(p.imageAltText || 'Fiji Dental Care Featured Image');
          setAuthor(p.author);
          setStatus(p.status);
          setFeatured(p.featured);
          setSeoTitle(p.seoTitle || '');
          setSeoDescription(p.seoDescription || '');
          
          if (p.publishedAt) {
            const localDate = new Date(p.publishedAt);
            const offset = localDate.getTimezoneOffset();
            const adjustedDate = new Date(localDate.getTime() - offset * 60 * 1000);
            setPublishedAt(adjustedDate.toISOString().slice(0, 16));
          } else {
            setPublishedAt('');
          }

          // Link to DB category relation or fallback
          if (p.categoryId) {
            setSelectedCategoryId(p.categoryId);
          } else if (p.categoryName) {
            const matched = catList.find(c => c.name.toLowerCase() === p.categoryName.toLowerCase());
            if (matched) {
              setSelectedCategoryId(matched.id);
            } else if (catList.length > 0) {
              setSelectedCategoryId(catList[0].id);
            }
          } else if (catList.length > 0) {
            setSelectedCategoryId(catList[0].id);
          }
        } else {
          setError(postData.error || 'Failed to fetch article details.');
        }
      } else {
        setError('Server returned an error fetching article details.');
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred loading content.');
    } finally {
      setIsLoading(false);
      setIsCategoriesLoading(false);
    }
  };

  const loadCategoriesOnly = async (selectNewId?: string) => {
    try {
      const response = await fetch('/api/admin/blog/categories');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          const list = result.categories || [];
          setCategories(list);
          if (selectNewId) {
            setSelectedCategoryId(selectNewId);
          }
        }
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!isSlugDirty) {
      const generated = val
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generated);
    }
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(e.target.value);
    setIsSlugDirty(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.url) {
          setFeaturedImage(result.url);
        } else {
          alert(result.error || 'Failed to upload featured image.');
        }
      } else {
        alert('Server upload error.');
      }
    } catch (err) {
      console.error(err);
      alert('Network failure uploading image.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setFeaturedImage('/images/implants after.jpg.jpeg');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError(null);
    setCatSuccessMsg(null);
    const name = newCatName.trim();

    if (!name) {
      setCatError('Category name is required.');
      return;
    }

    const duplicate = categories.some(
      c => c.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) {
      setCatError('A category with this name already exists.');
      return;
    }

    setIsSavingCat(true);
    try {
      const response = await fetch('/api/admin/blog/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description: newCatDesc.trim() || null
        })
      });

      const result = await response.json();
      if (response.ok && result.success && result.category) {
        const createdCat = result.category;
        setCatSuccessMsg('Category created successfully!');
        setNewCatName('');
        setNewCatDesc('');
        
        await loadCategoriesOnly(createdCat.id);
        
        setTimeout(() => {
          setShowNewCatModal(false);
          setCatSuccessMsg(null);
        }, 1200);
      } else {
        setCatError(result.error || 'Failed to save category.');
      }
    } catch (err) {
      console.error(err);
      setCatError('A network connection error occurred.');
    } finally {
      setIsSavingCat(false);
    }
  };

  const insertFormatting = (prefix: string, suffix: string = '') => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    const replacement = prefix + (selectedText || 'text') + suffix;

    setContent(
      text.substring(0, start) + replacement + text.substring(end)
    );

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + (selectedText || 'text').length);
    }, 10);
  };

  const insertEmoji = (emoji: string) => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const after = text.substring(end, text.length);

    setContent(before + emoji + after);
    
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = start + emoji.length;
      textarea.selectionEnd = start + emoji.length;
    }, 10);
  };

  const handleSubmit = async (e: React.FormEvent, finalStatus?: string) => {
    e.preventDefault();
    setError(null);
    setIsSaving(true);

    const postStatus = finalStatus || status;

    if (!title.trim() || !excerpt.trim() || !content.trim() || !selectedCategoryId || !author.trim()) {
      setError('Please fill in all required fields (Title, Category, Excerpt, Content, Author).');
      setIsSaving(false);
      return;
    }

    try {
      const response = await fetch(`/api/admin/blog/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim(),
          excerpt: excerpt.trim(),
          content: content.trim(),
          featuredImage,
          imageAltText: imageAltText.trim(),
          categoryId: selectedCategoryId,
          author: author.trim(),
          status: postStatus,
          featured,
          seoTitle: seoTitle.trim() || null,
          seoDescription: seoDescription.trim() || null,
          publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        router.push('/admin/blog');
      } else {
        setError(result.error || 'Failed to save blog post changes.');
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred.');
    } finally {
      setIsSaving(false);
    }
  };

  const renderPreviewContent = (text: string) => {
    return text.split('\n\n').map((paragraph, index) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith('## ')) {
        return <h3 key={index} className="text-xl font-bold font-serif text-[#4A3428] mt-6 mb-3">{trimmed.replace('## ', '')}</h3>;
      }
      if (trimmed.startsWith('### ')) {
        return <h4 key={index} className="text-lg font-bold font-serif text-[#4A3428] mt-5 mb-2.5">{trimmed.replace('### ', '')}</h4>;
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const listItems = trimmed.split('\n').map(item => item.replace(/^[-*]\s+/, ''));
        return (
          <ul key={index} className="list-disc pl-5 my-4 space-y-1.5 text-xs text-muted-foreground">
            {listItems.map((li, i) => <li key={i}>{li}</li>)}
          </ul>
        );
      }

      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.split('\n').map(line => line.replace(/^>\s*/, '')).join('\n');
        return (
          <div key={index} className="pl-4 border-l-4 border-accent bg-[#F8F3EB]/80 py-3 px-4 rounded-r-xl my-4 text-xs font-medium italic text-[#4A3428] whitespace-pre-line">
            {quoteText}
          </div>
        );
      }

      if (trimmed.startsWith('![') && trimmed.endsWith(')')) {
        const match = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (match) {
          const alt = match[1];
          const url = match[2];
          return (
            <div key={index} className="my-4 rounded-2xl overflow-hidden bg-secondary/15">
              <img src={url} alt={alt} className="w-full max-h-[300px] object-cover" />
              {alt && <p className="text-[10px] text-center text-muted-foreground mt-1.5 italic font-sans">{alt}</p>}
            </div>
          );
        }
      }

      return (
        <p key={index} className="text-xs text-muted-foreground leading-relaxed mb-4 whitespace-pre-line">
          {trimmed}
        </p>
      );
    });
  };

  const currentCategoryName = categories.find(c => c.id === selectedCategoryId)?.name || 'General Dentistry';

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] space-y-3 font-sans">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
        <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Loading article records...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans pb-12 select-none">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/80 pb-4">
        <div className="space-y-1">
          <Link href="/admin/blog" className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1 uppercase tracking-wider">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog Console
          </Link>
          <h1 className="text-2xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Edit Publication Settings</h1>
        </div>

        {/* Action triggers */}
        <div className="flex gap-2">
          <Button
            onClick={(e) => handleSubmit(e, 'Draft')}
            disabled={isSaving}
            variant="outline"
            className="border-border hover:bg-secondary/15 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" /> Keep Draft
          </Button>
          <Button
            onClick={(e) => handleSubmit(e, status === 'Draft' ? 'Published' : status)}
            disabled={isSaving}
            className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white border border-[#C9A66B]/25 rounded-xl text-xs uppercase tracking-wider font-bold px-5 flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-accent" /> Save & Update
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: EDITOR FORM (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="flex justify-between items-center bg-[#F8F3EB] dark:bg-[#2D2118]/40 p-1 rounded-xl border border-border/80 max-w-[200px]">
            <button
              onClick={() => setEditorMode('EDIT')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                editorMode === 'EDIT' ? 'bg-accent text-[#2D2118]' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Edit className="w-3.5 h-3.5" /> Edit Mode
            </button>
            <button
              onClick={() => setEditorMode('PREVIEW')}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                editorMode === 'PREVIEW' ? 'bg-accent text-[#2D2118]' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
          </div>

          {editorMode === 'EDIT' ? (
            <form onSubmit={(e) => handleSubmit(e)} className="space-y-5 text-xs text-foreground/80 font-semibold">
              
              {/* Title & Slug */}
              <div className="space-y-4 bg-white/40 dark:bg-slate-900/20 p-5 rounded-2xl border border-border/60">
                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider">Article Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Understanding Tooth Sensitivity triggers"
                    value={title}
                    onChange={handleTitleChange}
                    className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent font-serif text-sm font-bold text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="uppercase tracking-wider flex items-center gap-1">
                    <span>URL Slug *</span>
                    <Sparkles className="w-3 h-3 text-accent" />
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. tooth-sensitivity-triggers"
                    value={slug}
                    onChange={handleSlugChange}
                    className="w-full px-4 py-2 border border-border dark:border-white/5 bg-background/40 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent font-mono text-[10px] text-accent"
                  />
                </div>
              </div>

              {/* Featured Image Upload / Media Section */}
              <div className="bg-white/40 dark:bg-slate-900/20 p-5 rounded-2xl border border-border/60 space-y-4">
                <div className="flex justify-between items-center border-b border-border/40 pb-2">
                  <label className="uppercase tracking-wider flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-accent" />
                    <span>Featured Image *</span>
                  </label>
                  <span className="text-[9px] text-muted-foreground uppercase font-mono">JPG, PNG allowed</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4 aspect-[16/10] bg-secondary/15 rounded-xl border border-border overflow-hidden relative flex items-center justify-center">
                    {featuredImage ? (
                      <img src={featuredImage} alt="Featured Post Visual" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-muted-foreground uppercase italic">No image selected</span>
                    )}

                    {isUploading && (
                      <div className="absolute inset-0 bg-[#2D2118]/85 flex flex-col items-center justify-center text-accent text-[10px] uppercase font-bold tracking-widest gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Uploading...</span>
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="bg-accent hover:bg-[#6B4F3F] text-[#2D2118] hover:text-white rounded-xl text-[10px] uppercase tracking-wider font-bold py-1.5 px-3 cursor-pointer flex items-center gap-1.5"
                      >
                        Upload Custom File
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleRemoveImage}
                        className="border-border text-foreground hover:bg-red-500/5 rounded-xl text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-500" /> Reset Default
                      </Button>
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept="image/*"
                        className="hidden"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider text-muted-foreground">Image Path Reference URL:</label>
                      <input
                        type="text"
                        required
                        value={featuredImage}
                        onChange={(e) => setFeaturedImage(e.target.value)}
                        className="w-full px-3 py-1.5 border border-border dark:border-white/5 bg-background/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-accent font-mono text-[9px] text-foreground/80"
                      />
                    </div>
                  </div>
                </div>

                {/* Alt Text */}
                <div className="space-y-1.5 pt-2 border-t border-border/40">
                  <label className="uppercase tracking-wider">Image Alt Text (Accessibility) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Closeup of healthy teeth restoration treatment"
                    value={imageAltText}
                    onChange={(e) => setImageAltText(e.target.value)}
                    className="w-full px-4 py-2 border border-border dark:border-white/5 bg-background/40 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground font-sans font-medium"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="bg-white/40 dark:bg-slate-900/20 p-5 rounded-2xl border border-border/60 space-y-1.5">
                <label className="uppercase tracking-wider">Short Summary Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Provide a brief summary of the article contents for grids and SEO search descriptions."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-4 py-2 border border-border dark:border-white/5 bg-background/40 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent leading-relaxed text-foreground font-sans font-medium"
                />
              </div>

              {/* Editor Textarea with custom toolbar */}
              <div className="bg-white/50 dark:bg-slate-900/30 rounded-2xl border border-border/60 overflow-hidden space-y-0.5">
                
                {/* Custom Markdown Formatting Toolbar */}
                <div className="bg-[#F8F3EB] dark:bg-[#2D2118]/50 px-4 py-2 border-b border-border/60 flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => insertFormatting('**', '**')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Bold"
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('*', '*')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Italic"
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('## ')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Heading 2"
                  >
                    <Heading2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('### ')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Heading 3"
                  >
                    <Heading3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('- ')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="List Item"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('[', '](url)')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Hyperlink"
                  >
                    <Link2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('![Image description](', ')')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Insert Image"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('> **IMPORTANT:** ')}
                    className="p-1.5 hover:bg-secondary/20 rounded text-foreground cursor-pointer"
                    title="Callout Box"
                  >
                    <AlertCircle className="w-4 h-4 text-accent" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEmojiRow(!showEmojiRow)}
                    className={`p-1.5 rounded cursor-pointer transition-colors ${
                      showEmojiRow ? 'bg-accent/20 text-accent font-bold' : 'hover:bg-secondary/20 text-foreground'
                    }`}
                    title="Insert Emoji"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                </div>

                {/* Emoji Row */}
                {showEmojiRow && (
                  <div className="bg-[#FFF8F0] dark:bg-[#1A120B] px-4 py-2 border-b border-border/60 flex items-center gap-2 flex-wrap border-t border-border/40">
                    <span className="text-[10px] text-muted-foreground font-black uppercase tracking-wider mr-1">Emojis:</span>
                    {['🦷', '🪥', '✨', '🩺', '👩‍⚕️', '👨‍⚕️', '🏥', '💡', '📝', '✅', '❌', '⚠️'].map(emoji => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => insertEmoji(emoji)}
                        className="text-base p-1 hover:scale-125 transition-transform duration-100 cursor-pointer"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}

                <textarea
                  ref={contentRef}
                  rows={14}
                  required
                  placeholder="Write the full body content here. Separate paragraphs with double line breaks. Use the toolbar buttons to format headings and links."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-5 py-4 border-none bg-background/30 focus:outline-none text-xs leading-relaxed text-foreground font-sans font-medium resize-y"
                />
              </div>

            </form>
          ) : (
            /* PREVIEW */
            <div className="bg-[#FFF8F0] p-6 sm:p-8 rounded-[32px] border border-border shadow-md space-y-6 text-left">
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{currentCategoryName}</span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#4A3428] leading-tight">{title || 'Untitled Post'}</h2>
                <div className="flex gap-4 text-[10px] text-muted-foreground uppercase font-semibold border-b border-border pb-3">
                  <span>Author: {author}</span>
                  <span>•</span>
                  <span>Date: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>

              {featuredImage && (
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-secondary/15">
                  <img src={featuredImage} alt={imageAltText} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="prose prose-slate max-w-none text-xs">
                {content ? renderPreviewContent(content) : <p className="text-xs italic text-muted-foreground">Write some body content to see preview.</p>}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: METADATA SETTINGS (4 COLS) */}
        <div className="lg:col-span-4 bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-3xl border border-border dark:border-white/5 space-y-6">
          <div className="space-y-1.5 border-b border-border/80 pb-3">
            <h3 className="font-serif text-base font-bold text-[#4A3428] dark:text-[#E7D8C9]">Metadata Settings</h3>
            <p className="text-[10px] text-muted-foreground">Classify and organize post attributes.</p>
          </div>

          <div className="space-y-5 text-xs text-foreground/80 font-semibold font-sans">
            
            {/* Category selection */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center select-none">
                <label className="uppercase tracking-wider">Treatment Category *</label>
                <button
                  type="button"
                  onClick={() => setShowNewCatModal(true)}
                  className="text-[9px] font-black text-accent hover:underline uppercase tracking-wider cursor-pointer flex items-center gap-0.5"
                >
                  <FolderPlus className="w-2.5 h-2.5" /> + New Category
                </button>
              </div>

              {isCategoriesLoading ? (
                <div className="py-2 text-center text-muted-foreground animate-pulse text-[10px]">Loading categories...</div>
              ) : (
                <select
                  value={selectedCategoryId}
                  onChange={(e) => setSelectedCategoryId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/50 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              )}
            </div>

            {/* Author */}
            <div className="space-y-1.5">
              <label className="uppercase tracking-wider">Author Name *</label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground"
              />
            </div>

            {/* Status selection */}
            <div className="space-y-1.5">
              <label className="uppercase tracking-wider">Publication Status *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/50 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
              >
                <option value="Draft">Draft (Private)</option>
                <option value="Published">Published (Public)</option>
                <option value="Scheduled">Scheduled (Release later)</option>
                <option value="Archived">Archived (Withdrawn)</option>
              </select>
            </div>

            {/* Schedule Publish Date */}
            {(status === 'Scheduled' || status === 'Published') && (
              <div className="space-y-1.5 p-3 bg-white/30 dark:bg-slate-900/10 rounded-xl border border-border/40">
                <label className="uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent" />
                  <span>Configure Publish Date *</span>
                </label>
                <input
                  type="datetime-local"
                  required
                  value={publishedAt}
                  onChange={(e) => setPublishedAt(e.target.value)}
                  className="w-full px-3 py-2 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground text-xs font-mono"
                />
                <p className="text-[9px] text-muted-foreground italic leading-tight">
                  {status === 'Scheduled' 
                    ? 'Post will automatically become visible to public search only after this configured date/time.'
                    : 'Configure retro-active or specific publish timestamp.'
                  }
                </p>
              </div>
            )}

            {/* Featured Post Toggle */}
            <div className="flex items-center justify-between p-3.5 bg-white/40 dark:bg-slate-900/10 border border-border/60 rounded-2xl">
              <div className="space-y-0.5">
                <span className="uppercase tracking-wider font-bold">Featured Post</span>
                <p className="text-[9px] text-muted-foreground leading-normal">Place prominently in the top spotlight banner on public blog catalogue.</p>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4.5 h-4.5 rounded-lg border-border bg-background focus:ring-0 focus:ring-offset-0 text-accent cursor-pointer accent-accent shrink-0"
              />
            </div>

            {/* SEO section */}
            <div className="space-y-3.5 border-t border-border/40 pt-4">
              <label className="uppercase tracking-wider font-bold text-[10px] text-accent flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SEO Configurations</span>
              </label>

              <div className="space-y-1.5">
                <label className="text-[9px] uppercase tracking-wider text-muted-foreground">SEO Title Override</label>
                <input
                  type="text"
                  placeholder="e.g. Best Dental Veneers in Hosur | Fiji Dental Care"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] uppercase tracking-wider text-muted-foreground">SEO Description Override</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Discover custom veneers, materials, and clinical processes under MDS specialists..."
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground text-xs leading-relaxed"
                />
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* MODAL: ADD NEW CATEGORY DIALOG */}
      {showNewCatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl animate-scale-in text-left">
            
            <div className="flex justify-between items-center border-b border-border/60 pb-3">
              <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-accent" /> Create Category
              </h3>
              <button 
                type="button" 
                onClick={() => { setShowNewCatModal(false); setCatError(null); }}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {catError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] rounded-xl flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{catError}</span>
              </div>
            )}

            {catSuccessMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-[11px] rounded-xl flex items-center gap-2 font-semibold">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                <span>{catSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreateCategory} className="space-y-4 text-xs font-semibold text-foreground/80">
              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">Category Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oral Health Tips"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="uppercase tracking-wider">Category Description (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Provide general overview of the articles inside this category."
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full px-4 py-2 border border-border dark:border-white/5 bg-background rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-foreground text-xs leading-normal"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 border-border rounded-xl font-bold uppercase tracking-wider text-[10px] py-4"
                  onClick={() => { setShowNewCatModal(false); setCatError(null); }}
                  disabled={isSavingCat}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-[#4A3428] hover:bg-[#6B4F3F] text-white border border-[#C9A66B]/25 rounded-xl font-bold uppercase tracking-wider text-[10px] py-4 cursor-pointer"
                  disabled={isSavingCat}
                >
                  {isSavingCat ? 'Saving...' : 'Create Category'}
                </Button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
