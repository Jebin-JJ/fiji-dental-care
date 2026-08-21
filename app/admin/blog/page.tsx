"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Trash2, 
  Edit3, 
  X, 
  AlertCircle,
  PlusCircle,
  Download,
  Eye,
  CheckCircle,
  Bookmark,
  FolderPlus,
  Settings,
  XCircle,
  Edit
} from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  imageAltText: string;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
  categoryName: string | null;
  author: string;
  status: string; // "Draft" | "Published" | "Scheduled" | "Archived"
  featured: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  _count?: {
    blogPosts: number;
  };
}

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'NEWEST_CREATED' | 'OLDEST_CREATED' | 'NEWEST_PUBLISHED' | 'OLDEST_PUBLISHED'>('NEWEST_CREATED');

  // Modals state
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);
  const [showManageCategoriesModal, setShowManageCategoriesModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Category Forms state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [catError, setCatError] = useState<string | null>(null);
  const [isSavingCat, setIsSavingCat] = useState(false);
  const [catSuccessMsg, setCatSuccessMsg] = useState<string | null>(null);

  // Category Edit state
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [editingCatDesc, setEditingCatDesc] = useState('');
  const [editCatError, setEditCatError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/blog');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setPosts(result.posts);
        } else {
          setError(result.error || 'Failed to fetch blog posts.');
        }
      } else {
        if (response.status === 401) {
          window.location.href = '/admin/login';
        } else {
          setError('Failed to fetch data from database.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/blog/categories');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setCategories(result.categories || []);
        }
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  const togglePublishStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Published' ? 'Draft' : 'Published';
    try {
      const response = await fetch(`/api/admin/blog/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setPosts(prev => prev.map(p => 
            p.id === id 
              ? { 
                  ...p, 
                  status: newStatus, 
                  publishedAt: newStatus === 'Published' ? new Date().toISOString() : null 
                } 
              : p
          ));
        }
      } else {
        alert('Failed to update status on server.');
      }
    } catch (err) {
      console.error(err);
      alert('A network error occurred.');
    }
  };

  const handleDeletePost = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/blog/${deleteConfirmId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setPosts(prev => prev.filter(p => p.id !== deleteConfirmId));
          setDeleteConfirmId(null);
          // Refresh categories count
          fetchCategories();
        }
      } else {
        alert('Failed to delete post.');
      }
    } catch (err) {
      console.error(err);
      alert('A network error occurred.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Add Category Handler
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatError(null);
    setCatSuccessMsg(null);
    const trimmedName = newCatName.trim();

    if (!trimmedName) {
      setCatError('Category name is required.');
      return;
    }

    // Check duplicate locally
    const duplicate = categories.some(
      c => c.name.toLowerCase() === trimmedName.toLowerCase()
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
          name: trimmedName,
          description: newCatDesc.trim() || null
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setCatSuccessMsg('Category created successfully!');
        setNewCatName('');
        setNewCatDesc('');
        await fetchCategories();
        setTimeout(() => {
          setShowNewCategoryModal(false);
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

  // Delete Category Handler (Unused categories only)
  const handleDeleteCategory = async (catId: string, postCount: number) => {
    if (postCount > 0) {
      alert('This category is currently used by blog posts. Please reassign these posts before deleting the category.');
      return;
    }

    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await fetch(`/api/admin/blog/categories/${catId}`, {
        method: 'DELETE'
      });

      const result = await response.json();
      if (response.ok && result.success) {
        await fetchCategories();
      } else {
        alert(result.error || 'Failed to delete category.');
      }
    } catch (err) {
      console.error(err);
      alert('A network error occurred.');
    }
  };

  // Update Category Handler
  const handleUpdateCategory = async (catId: string) => {
    setEditCatError(null);
    const trimmedName = editingCatName.trim();
    if (!trimmedName) {
      setEditCatError('Category name is required.');
      return;
    }

    // Check duplicate locally excluding current
    const duplicate = categories.some(
      c => c.name.toLowerCase() === trimmedName.toLowerCase() && c.id !== catId
    );
    if (duplicate) {
      setEditCatError('A category with this name already exists.');
      return;
    }

    try {
      const response = await fetch(`/api/admin/blog/categories/${catId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          description: editingCatDesc.trim() || null
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setEditingCatId(null);
        await fetchCategories();
        // Refresh posts list to display modified category name
        await fetchPosts();
      } else {
        setEditCatError(result.error || 'Failed to update category.');
      }
    } catch (err) {
      console.error(err);
      setEditCatError('A network error occurred.');
    }
  };

  // Filter & Sort Logic
  const filteredPosts = posts
    .filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (post.category?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (post.categoryName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase());

      const catName = post.category?.name || post.categoryName || '';
      const matchesCategory = categoryFilter === 'ALL' || catName === categoryFilter;
      const matchesStatus = statusFilter === 'ALL' || post.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'NEWEST_CREATED') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'OLDEST_CREATED') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (sortBy === 'NEWEST_PUBLISHED') {
        const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return timeB - timeA;
      } else {
        const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : Infinity;
        const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : Infinity;
        return timeA - timeB;
      }
    });

  // Date formatting helper
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Not Published';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-8 font-sans pb-12 select-none">
      
      {/* 1. Page Header with Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase font-sans">MARKETING COMMUNICATIONS</span>
          <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Blog CMS Console</h1>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link href="/admin/blog/new">
            <Button className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white border border-[#C9A66B]/25 rounded-xl text-xs uppercase tracking-wider font-bold px-5 flex items-center gap-1.5 cursor-pointer">
              <PlusCircle className="w-4 h-4 text-accent animate-pulse" /> Write Post
            </Button>
          </Link>

          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-secondary/15 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 ml-auto sm:ml-0"
            onClick={() => window.open('/api/admin/export/blog', '_blank')}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Export CSV</span>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* 2. Filters & Searches */}
      <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 border border-border dark:border-white/5 p-6 rounded-3xl space-y-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          
          <div className="lg:col-span-4 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase font-sans">Search Articles</label>
            <div className="relative font-sans">
              <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80" />
              <input 
                type="text"
                placeholder="Search title, category, excerpt, author..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            {/* Category filter label with inline CRUD modal triggers */}
            <div className="flex justify-between items-center select-none mb-0.5">
              <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase font-sans">Category</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewCategoryModal(true)}
                  className="text-[9px] font-black text-accent hover:underline uppercase tracking-wider cursor-pointer flex items-center gap-0.5"
                  title="Create New Category"
                >
                  <FolderPlus className="w-2.5 h-2.5" /> + New
                </button>
                <span className="text-muted-foreground/30 text-[9px] select-none">|</span>
                <button
                  type="button"
                  onClick={() => setShowManageCategoriesModal(true)}
                  className="text-[9px] font-black text-accent hover:underline uppercase tracking-wider cursor-pointer flex items-center gap-0.5"
                  title="Manage Categories"
                >
                  <Settings className="w-2.5 h-2.5" /> Manage
                </button>
              </div>
            </div>
            
            <select
              className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="ALL">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase font-sans">Status</label>
            <select
              className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase font-sans">Sort Order</label>
            <select
              className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer font-semibold text-accent"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="NEWEST_CREATED">Newest Created</option>
              <option value="OLDEST_CREATED">Oldest Created</option>
              <option value="NEWEST_PUBLISHED">Newest Published</option>
              <option value="OLDEST_PUBLISHED">Oldest Published</option>
            </select>
          </div>

        </div>

        {(searchTerm || categoryFilter !== 'ALL' || statusFilter !== 'ALL') && (
          <div className="flex justify-end pt-1">
            <button
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('ALL');
                setStatusFilter('ALL');
              }}
              className="text-[10px] font-black text-accent hover:underline flex items-center gap-1 uppercase tracking-wider cursor-pointer font-sans"
            >
              <X className="w-3.5 h-3.5" /> Clear active filters
            </button>
          </div>
        )}
      </div>

      {/* 3. Blog posts registry List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(idx => (
            <div key={idx} className="h-16 w-full rounded-2xl bg-secondary/10 dark:bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-4 font-sans">
          <div className="flex justify-between items-center text-xs text-muted-foreground font-semibold">
            <span>Showing {filteredPosts.length} of {posts.length} articles</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border dark:border-white/5 bg-background/30">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F3EB] dark:bg-[#2D2118]/50 border-b border-border dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  <th className="p-4 w-20">Preview</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Author</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4">Published Date</th>
                  <th className="p-4">Created At</th>
                  <th className="p-4 text-center">Featured</th>
                  <th className="p-4 text-center">Quick Publish</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="p-12 text-center text-muted-foreground/60 italic font-semibold">
                      No blog posts written yet. Click 'Write Post' to start.
                    </td>
                  </tr>
                ) : (
                  filteredPosts.map((post) => (
                    <tr 
                      key={post.id} 
                      className="border-b border-border/60 dark:border-white/5 hover:bg-secondary/5 transition-colors font-sans"
                    >
                      {/* Preview Image cell */}
                      <td className="p-4">
                        {post.featuredImage ? (
                          <div className="relative w-12 h-8 rounded-lg overflow-hidden border border-border/60 bg-secondary/20">
                            <img
                              src={post.featuredImage}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-8 rounded-lg bg-[#F8F3EB] dark:bg-[#2D2118] border border-accent/20 flex items-center justify-center text-[10px] text-accent font-black uppercase tracking-wider font-sans">
                            FDC
                          </div>
                        )}
                      </td>
                      
                      {/* Title & Slug */}
                      <td className="p-4">
                        <div>
                          <p className="font-bold text-foreground font-serif text-sm leading-snug">{post.title}</p>
                          <p className="text-[9px] text-accent font-mono truncate max-w-[200px] mt-0.5">{post.slug}</p>
                        </div>
                      </td>

                      <td className="p-4 text-muted-foreground font-semibold font-sans">
                        {post.category?.name || post.categoryName || 'General Dentistry'}
                      </td>
                      <td className="p-4 text-muted-foreground font-sans">{post.author}</td>
                      
                      {/* Status badge */}
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${
                          post.status === 'Published' 
                            ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' 
                            : post.status === 'Scheduled'
                            ? 'bg-blue-500/10 text-blue-600 border-blue-500/20'
                            : post.status === 'Archived'
                            ? 'bg-slate-500/10 text-slate-600 border-slate-500/20'
                            : 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                        }`}>
                          {post.status}
                        </span>
                      </td>

                      <td className="p-4 text-muted-foreground font-sans">{formatDate(post.publishedAt)}</td>
                      <td className="p-4 text-muted-foreground/65 font-sans">{formatDate(post.createdAt)}</td>
                      
                      {/* Featured Indicator */}
                      <td className="p-4 text-center">
                        {post.featured ? (
                          <span className="inline-flex items-center justify-center p-1 bg-amber-500/10 rounded-full text-amber-500 border border-amber-500/20" title="Featured Spotlight Banner">
                            <Bookmark className="w-3.5 h-3.5 fill-amber-500/20" />
                          </span>
                        ) : (
                          <span className="text-[10px] text-muted-foreground">-</span>
                        )}
                      </td>

                      {/* Quick Toggle Publish */}
                      <td className="p-4 text-center">
                        <button
                          onClick={() => togglePublishStatus(post.id, post.status)}
                          className={`px-3 py-1 rounded-xl text-[9px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                            post.status === 'Published'
                              ? 'bg-amber-500/5 hover:bg-amber-500/15 text-amber-600 border-amber-500/20'
                              : 'bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-600 border-emerald-500/20'
                          }`}
                          title={post.status === 'Published' ? 'Revert to Draft' : 'Publish Article'}
                        >
                          {post.status === 'Published' ? 'Unpublish' : 'Publish'}
                        </button>
                      </td>

                      {/* Detail actions */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <Link href={`/blog/${post.slug}`} target="_blank">
                            <Button variant="outline" className="h-8 w-8 p-0 border-border hover:bg-secondary/15 rounded-lg text-muted-foreground" title="View Public Link">
                              <Eye className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                          
                          <Link href={`/admin/blog/${post.id}/edit`}>
                            <Button variant="outline" className="h-8 w-8 p-0 border-border hover:bg-secondary/15 rounded-lg text-accent" title="Edit Article Content">
                              <Edit3 className="w-3.5 h-3.5" />
                            </Button>
                          </Link>

                          <Button 
                            variant="outline"
                            onClick={() => setDeleteConfirmId(post.id)}
                            className="h-8 w-8 p-0 border-border hover:bg-red-500/10 rounded-lg text-red-500 cursor-pointer"
                            title="Delete Article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL 1: ADD NEW CATEGORY DIALOG */}
      {showNewCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-5 shadow-2xl animate-scale-in text-left">
            
            <div className="flex justify-between items-center border-b border-border/60 pb-3">
              <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-accent" /> Create Category
              </h3>
              <button 
                type="button" 
                onClick={() => { setShowNewCategoryModal(false); setCatError(null); }}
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
                  onClick={() => { setShowNewCategoryModal(false); setCatError(null); }}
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

      {/* MODAL 2: MANAGE CATEGORIES DIALOG */}
      {showManageCategoriesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl animate-scale-in text-left">
            
            <div className="flex justify-between items-center border-b border-border/60 pb-3">
              <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
                <Settings className="w-5 h-5 text-accent animate-spin" style={{ animationDuration: '6s' }} /> Manage Treatment Categories
              </h3>
              <button 
                type="button" 
                onClick={() => { setShowManageCategoriesModal(false); setEditingCatId(null); setEditCatError(null); }}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editCatError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] rounded-xl flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{editCatError}</span>
              </div>
            )}

            <div className="max-h-[300px] overflow-y-auto pr-1 space-y-3 font-sans">
              {categories.length === 0 ? (
                <p className="text-xs text-muted-foreground/60 italic text-center py-6">No categories found in database.</p>
              ) : (
                categories.map(cat => {
                  const postCount = cat._count?.blogPosts || 0;
                  const isEditing = editingCatId === cat.id;

                  return (
                    <div 
                      key={cat.id} 
                      className="p-3.5 bg-white/40 dark:bg-slate-900/10 border border-border/60 rounded-2xl flex flex-col gap-2.5 text-xs"
                    >
                      {isEditing ? (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-accent">Category Name</label>
                            <input 
                              type="text"
                              value={editingCatName}
                              onChange={(e) => setEditingCatName(e.target.value)}
                              className="w-full px-3 py-1.5 border border-border rounded-lg bg-background text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-accent"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase text-accent">Description</label>
                            <textarea 
                              rows={1}
                              value={editingCatDesc}
                              onChange={(e) => setEditingCatDesc(e.target.value)}
                              className="w-full px-3 py-1.5 border border-border rounded-lg bg-background text-xs focus:outline-none focus:ring-1 focus:ring-accent leading-normal"
                            />
                          </div>

                          <div className="flex gap-2 justify-end">
                            <button
                              type="button"
                              onClick={() => { setEditingCatId(null); setEditCatError(null); }}
                              className="px-2.5 py-1 text-[10px] font-black text-muted-foreground border border-border rounded-lg hover:bg-secondary/10"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateCategory(cat.id)}
                              className="px-3 py-1 text-[10px] font-bold text-[#2D2118] bg-accent rounded-lg hover:bg-[#6B4F3F] hover:text-white"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-start">
                          <div className="space-y-1 max-w-[70%]">
                            <h4 className="font-bold text-foreground text-sm flex items-center gap-1.5 leading-none">
                              {cat.name}
                              <span className="text-[9px] font-bold text-accent px-2 py-0.5 bg-[#F8F3EB] dark:bg-[#2D2118] border border-border dark:border-white/5 rounded-full inline-block">
                                {postCount} {postCount === 1 ? 'post' : 'posts'}
                              </span>
                            </h4>
                            {cat.description && (
                              <p className="text-[10px] text-muted-foreground leading-normal mt-1">{cat.description}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCatId(cat.id);
                                setEditingCatName(cat.name);
                                setEditingCatDesc(cat.description || '');
                                setEditCatError(null);
                              }}
                              className="p-1.5 hover:bg-secondary/15 rounded-lg text-accent cursor-pointer"
                              title="Edit Category Details"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(cat.id, postCount)}
                              className={`p-1.5 rounded-lg cursor-pointer ${
                                postCount > 0 
                                  ? 'text-muted-foreground/30 cursor-not-allowed'
                                  : 'hover:bg-red-500/10 text-red-500'
                              }`}
                              title={postCount > 0 ? "Cannot delete category in use" : "Delete Category"}
                              disabled={postCount > 0}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex justify-end pt-2 border-t border-border/40">
              <Button
                type="button"
                variant="outline"
                className="border-border rounded-xl font-bold uppercase tracking-wider text-[10px] py-4 px-6"
                onClick={() => { setShowManageCategoriesModal(false); setEditingCatId(null); setEditCatError(null); }}
              >
                Close Manager
              </Button>
            </div>

          </div>
        </div>
      )}

      {/* Delete confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl animate-scale-in text-center font-sans">
            
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-foreground">Confirm Deletion</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Are you sure you want to delete this blog post? It will immediately disappear from the public website, and this action is permanent.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border rounded-xl font-bold uppercase tracking-wider text-xs py-5"
                onClick={() => setDeleteConfirmId(null)}
                disabled={isDeleting}
              >
                No, Cancel
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold uppercase tracking-wider text-xs py-5 cursor-pointer"
                onClick={handleDeletePost}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
