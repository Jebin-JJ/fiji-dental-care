"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Toaster } from 'sonner';
import {
  LayoutDashboard,
  CalendarDays,
  MessageSquare,
  BookOpen,
  FileText,
  Tag,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  CheckCheck,
  ExternalLink,
  Loader2,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { adminFetch, timeAgo } from '@/lib/admin-client';

interface Notification {
  id: string;
  type: string;
  description: string;
  referenceId: string | null;
  referenceType: string | null;
  isRead: boolean;
  createdAt: string;
}

interface SearchResults {
  appointments: Array<{ id: string; name: string; bookingId: string; service: string; date: string }>;
  enquiries: Array<{ id: string; name: string; enquiryId: string; subject: string }>;
  blogPosts: Array<{ id: string; title: string; slug: string; status: string; categoryName: string | null }>;
}

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: 'Clinic',
    items: [
      { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      { name: 'Appointments', href: '/admin/appointments', icon: CalendarDays },
      { name: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare },
    ],
  },
  {
    label: 'Website',
    items: [
      { name: 'Blog', href: '/admin/blog', icon: BookOpen },
      { name: 'Website Content', href: '/admin/content', icon: FileText },
      { name: 'Offers', href: '/admin/offers', icon: Tag },
    ],
  },
  {
    label: 'System',
    items: [{ name: 'Settings', href: '/admin/settings', icon: Settings }],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

function isActive(pathname: string, href: string) {
  return href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(href + '/');
}

/** Breadcrumb trail for the current admin path. */
function breadcrumbFor(pathname: string): { label: string; href?: string }[] {
  const section = ALL_ITEMS.find((i) => i.href !== '/admin' && isActive(pathname, i.href));
  if (!section) return [{ label: 'Dashboard' }];
  const rest = pathname.slice(section.href.length).split('/').filter(Boolean);
  const trail: { label: string; href?: string }[] = [{ label: section.name, href: rest.length ? section.href : undefined }];
  if (rest.length === 0) return trail;
  const last = rest[rest.length - 1];
  const label =
    last === 'new'
      ? 'New'
      : last === 'edit'
        ? 'Edit'
        : last === 'availability'
          ? 'Availability'
          : section.href === '/admin/content'
            ? rest[0].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
            : 'Details';
  trail.push({ label });
  return trail;
}

const NOTIF_LABEL: Record<string, string> = {
  APPOINTMENT_NEW: 'New appointment',
  APPOINTMENT_CONFIRMED: 'Appointment confirmed',
  APPOINTMENT_CANCELLED: 'Appointment cancelled',
  ENQUIRY_NEW: 'New enquiry',
  BLOG_PUBLISHED: 'Blog post published',
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/admin';
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Remember the collapsed sidebar between visits
  useEffect(() => {
    setCollapsed(localStorage.getItem('admin-sidebar-collapsed') === '1');
  }, []);
  const toggleCollapsed = () => {
    setCollapsed((c) => {
      localStorage.setItem('admin-sidebar-collapsed', c ? '0' : '1');
      return !c;
    });
  };

  // Close the mobile drawer and popovers on navigation
  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Click outside / Escape closes popovers
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(t)) setNotifOpen(false);
      if (accountRef.current && !accountRef.current.contains(t)) setAccountOpen(false);
      if (searchRef.current && !searchRef.current.contains(t)) setSearchOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setAccountOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
      // "/" jumps to search unless the user is typing somewhere
      const el = e.target as HTMLElement;
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) && !el.isContentEditable) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const fetchNotifications = useCallback(async () => {
    const res = await adminFetch<{ notifications: Notification[]; unreadCount: number }>('/api/admin/notifications');
    if (res.ok && res.data) {
      setNotifications(res.data.notifications);
      setUnreadCount(res.data.unreadCount ?? res.data.notifications.filter((n) => !n.isRead).length);
    }
  }, []);

  useEffect(() => {
    if (isLoginPage) return;
    fetchNotifications();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') fetchNotifications();
    }, 30000);
    return () => clearInterval(interval);
  }, [isLoginPage, fetchNotifications]);

  useEffect(() => {
    if (isLoginPage) return;
    adminFetch<{ user: { name: string; email: string } }>('/api/admin/settings').then((res) => {
      if (res.ok && res.data) setProfile(res.data.user);
    });
  }, [isLoginPage]);

  // Settings page tells us when the profile changes
  useEffect(() => {
    const onUpdate = (e: Event) => setProfile((e as CustomEvent).detail);
    window.addEventListener('admin-profile-updated', onUpdate);
    return () => window.removeEventListener('admin-profile-updated', onUpdate);
  }, []);

  // Debounced global search
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults(null);
      return;
    }
    setSearching(true);
    const timer = setTimeout(async () => {
      const res = await adminFetch<SearchResults>(`/api/admin/search?q=${encodeURIComponent(q)}`);
      if (res.ok && res.data) {
        setResults({
          appointments: res.data.appointments || [],
          enquiries: res.data.enquiries || [],
          blogPosts: res.data.blogPosts || [],
        });
      }
      setSearching(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const openNotification = async (n: Notification) => {
    setNotifOpen(false);
    if (!n.isRead) {
      setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)));
      setUnreadCount((c) => Math.max(0, c - 1));
      adminFetch('/api/admin/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: n.id }),
      });
    }
    if (n.referenceType === 'APPOINTMENT' && n.referenceId) router.push(`/admin/appointments/${n.referenceId}`);
    else if (n.referenceType === 'ENQUIRY' && n.referenceId) router.push(`/admin/enquiries/${n.referenceId}`);
    else if (n.referenceType === 'BLOG') router.push('/admin/blog');
  };

  const markAllRead = async () => {
    const res = await adminFetch('/api/admin/notifications', { method: 'PUT' });
    if (res.ok) fetchNotifications();
  };

  const signOut = async () => {
    setSigningOut(true);
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
    router.push('/admin/login');
    router.refresh();
  };

  if (isLoginPage) {
    return (
      <div className="admin-theme min-h-screen">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </div>
    );
  }

  const crumbs = breadcrumbFor(pathname);
  const initials = (profile?.name || 'Admin')
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const hasResults =
    results && (results.appointments.length || results.enquiries.length || results.blogPosts.length);
  const closeSearch = () => {
    setQuery('');
    setSearchOpen(false);
  };

  const sidebar = (isMobile: boolean) => {
    const narrow = collapsed && !isMobile;
    return (
      <div className="flex flex-col h-full">
        {/* Brand */}
        <div className={cn('flex items-center h-16 border-b border-white/10 shrink-0', narrow ? 'justify-center px-2' : 'gap-3 px-5')}>
          <span className="relative w-9 h-9 rounded-lg bg-[#FFF8ED] flex items-center justify-center shrink-0 overflow-hidden">
            <Image src="/images/fiji_logo.webp" alt="" width={28} height={28} className="object-contain" />
          </span>
          {!narrow && (
            <div className="min-w-0">
              <p className="font-serif text-[15px] leading-tight text-[#FFF8ED] truncate">FiJi Dental Care</p>
              <p className="text-xs text-[#B9A58C]">Clinic admin</p>
            </div>
          )}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="ml-auto p-2 rounded-lg text-[#E9DCC8] hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav aria-label="Admin" className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!narrow && <p className="px-3 mb-1.5 text-xs font-medium text-[#9C8670]">{group.label}</p>}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        title={narrow ? item.name : undefined}
                        className={cn(
                          'relative flex items-center rounded-lg text-[15px] transition-colors',
                          narrow ? 'justify-center h-11 w-11 mx-auto' : 'gap-3 h-10 px-3',
                          active
                            ? 'bg-[#3A2519] text-[#E8C77E] font-medium'
                            : 'text-[#D6C6B0] hover:bg-white/[0.06] hover:text-[#FFF8ED]',
                        )}
                      >
                        {active && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-[#C99B4E]" aria-hidden />}
                        <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden />
                        {narrow ? <span className="sr-only">{item.name}</span> : <span className="truncate">{item.name}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Profile + sign out */}
        <div className="border-t border-white/10 p-3 space-y-1 shrink-0">
          <Link
            href="/admin/settings"
            title={narrow ? 'Your profile' : undefined}
            className={cn('flex items-center rounded-lg hover:bg-white/[0.06]', narrow ? 'justify-center p-1.5' : 'gap-3 p-2')}
          >
            <span className="w-8 h-8 rounded-full bg-[#C99B4E] text-[#2B1A12] text-sm font-semibold flex items-center justify-center shrink-0">
              {initials}
            </span>
            {!narrow && (
              <span className="min-w-0">
                <span className="block text-sm font-medium text-[#FFF8ED] truncate">{profile?.name || 'Clinic Manager'}</span>
                <span className="block text-xs text-[#9C8670] truncate">{profile?.email || ' '}</span>
              </span>
            )}
          </Link>
          <button
            onClick={signOut}
            disabled={signingOut}
            title={narrow ? 'Sign out' : undefined}
            className={cn(
              'w-full flex items-center rounded-lg text-[15px] text-[#E8B4A8] hover:bg-[#C74747]/15 hover:text-[#F5C9BF] cursor-pointer',
              narrow ? 'justify-center h-10' : 'gap-3 h-10 px-3',
            )}
          >
            {signingOut ? <Loader2 className="w-[18px] h-[18px] animate-spin" /> : <LogOut className="w-[18px] h-[18px]" aria-hidden />}
            {narrow ? <span className="sr-only">Sign out</span> : 'Sign out'}
          </button>
          {!isMobile && (
            <button
              onClick={toggleCollapsed}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className={cn(
                'w-full flex items-center rounded-lg text-sm text-[#9C8670] hover:text-[#FFF8ED] hover:bg-white/[0.06] cursor-pointer',
                narrow ? 'justify-center h-9' : 'gap-3 h-9 px-3',
              )}
            >
              {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
              {!narrow && 'Collapse'}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="admin-theme min-h-screen flex font-sans">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-3 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          'admin-sidebar hidden lg:block fixed inset-y-0 left-0 z-30 transition-[width] duration-200',
          collapsed ? 'w-[76px]' : 'w-64',
        )}
      >
        {sidebar(false)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-[#24160F]/60 admin-fade" onClick={() => setMobileOpen(false)} aria-hidden />
          <aside className="admin-sidebar absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl admin-drawer-left">
            {sidebar(true)}
          </aside>
        </div>
      )}

      <div className={cn('flex-1 min-w-0 flex flex-col transition-[padding] duration-200', collapsed ? 'lg:pl-[76px]' : 'lg:pl-64')}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-[#E6D9C5] flex items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-2 rounded-lg text-[#2B1A12] hover:bg-[#F4ECDF]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
            <ol className="flex items-center gap-1.5 text-sm min-w-0">
              <li className="hidden sm:block">
                <Link href="/admin" className="text-[#76685C] hover:text-[#2B1A12]">
                  Admin
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5 min-w-0">
                  <ChevronRight className={cn('w-3.5 h-3.5 text-[#B5A794] shrink-0', i === 0 && 'hidden sm:block')} aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="text-[#76685C] hover:text-[#2B1A12] truncate">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-[#2B1A12] truncate">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Global search */}
          <div ref={searchRef} className="relative hidden md:block w-64 lg:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C8E80]" aria-hidden />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search patients, IDs, posts…"
              aria-label="Search the admin"
              className="w-full h-9 pl-9 pr-10 rounded-lg border border-[#E6D9C5] bg-[#FBF7F0] text-sm text-[#2B1A12] placeholder:text-[#9C8E80] focus:bg-white focus:outline-none focus:border-[#C99B4E] focus:ring-2 focus:ring-[#C99B4E]/25"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-[#9C8E80] border border-[#E6D9C5] rounded px-1.5 bg-white">
              /
            </kbd>
            {searchOpen && query.trim().length > 1 && (
              <div className="absolute right-0 top-11 w-[26rem] max-h-[70vh] overflow-y-auto bg-white border border-[#E6D9C5] rounded-xl shadow-xl admin-pop text-sm">
                {searching && !results ? (
                  <p className="flex items-center gap-2 px-4 py-6 text-[#76685C]">
                    <Loader2 className="w-4 h-4 animate-spin" /> Searching…
                  </p>
                ) : !hasResults ? (
                  <p className="px-4 py-6 text-[#76685C]">No appointments, enquiries or posts match “{query.trim()}”.</p>
                ) : (
                  <div className="py-2">
                    {results!.appointments.length > 0 && (
                      <SearchGroup title="Appointments">
                        {results!.appointments.map((a) => (
                          <SearchItem key={a.id} href={`/admin/appointments/${a.id}`} onClick={closeSearch} title={a.name} meta={`${a.bookingId} · ${a.service}`} />
                        ))}
                      </SearchGroup>
                    )}
                    {results!.enquiries.length > 0 && (
                      <SearchGroup title="Enquiries">
                        {results!.enquiries.map((e) => (
                          <SearchItem key={e.id} href={`/admin/enquiries/${e.id}`} onClick={closeSearch} title={e.name} meta={`${e.enquiryId} · ${e.subject}`} />
                        ))}
                      </SearchGroup>
                    )}
                    {results!.blogPosts.length > 0 && (
                      <SearchGroup title="Blog posts">
                        {results!.blogPosts.map((p) => (
                          <SearchItem key={p.id} href={`/admin/blog/${p.id}/edit`} onClick={closeSearch} title={p.title} meta={`${p.status}${p.categoryName ? ` · ${p.categoryName}` : ''}`} />
                        ))}
                      </SearchGroup>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              onClick={() => setNotifOpen((o) => !o)}
              aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'}
              aria-expanded={notifOpen}
              className="relative w-9 h-9 rounded-lg flex items-center justify-center text-[#49372B] hover:bg-[#F4ECDF] cursor-pointer"
            >
              <Bell className="w-[18px] h-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C74747] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-11 w-[calc(100vw-2rem)] sm:w-96 bg-white border border-[#E6D9C5] rounded-xl shadow-xl admin-pop overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#F0E7DA]">
                  <p className="font-semibold text-[#2B1A12]">Notifications</p>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-sm font-medium text-[#8F6526] hover:underline inline-flex items-center gap-1 cursor-pointer">
                      <CheckCheck className="w-4 h-4" /> Mark all as read
                    </button>
                  )}
                </div>
                <ul className="max-h-96 overflow-y-auto divide-y divide-[#F0E7DA]">
                  {notifications.length === 0 ? (
                    <li className="px-4 py-10 text-center text-sm text-[#76685C]">You’re all caught up. New bookings and enquiries will show here.</li>
                  ) : (
                    notifications.map((n) => (
                      <li key={n.id}>
                        <button
                          onClick={() => openNotification(n)}
                          className={cn(
                            'w-full text-left px-4 py-3 flex gap-3 hover:bg-[#FBF7F0] cursor-pointer',
                            !n.isRead && 'bg-[#FDF8EE]',
                          )}
                        >
                          <span className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', n.isRead ? 'bg-transparent' : 'bg-[#C99B4E]')} aria-hidden />
                          <span className="min-w-0">
                            <span className="block text-xs font-medium text-[#8F6526]">{NOTIF_LABEL[n.type] ?? n.type.replace(/_/g, ' ').toLowerCase()}</span>
                            <span className={cn('block text-sm', n.isRead ? 'text-[#76685C]' : 'text-[#2B1A12] font-medium')}>{n.description}</span>
                            <span className="block text-xs text-[#9C8E80] mt-0.5">{timeAgo(n.createdAt)}</span>
                          </span>
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Account menu */}
          <div ref={accountRef} className="relative">
            <button
              onClick={() => setAccountOpen((o) => !o)}
              aria-expanded={accountOpen}
              aria-label="Account menu"
              className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-lg hover:bg-[#F4ECDF] cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[#2B1A12] text-[#E8C77E] text-xs font-semibold flex items-center justify-center">{initials}</span>
              <span className="hidden sm:block text-sm font-medium text-[#2B1A12] max-w-[10rem] truncate">{profile?.name || 'Admin'}</span>
              <ChevronDown className="w-4 h-4 text-[#76685C]" aria-hidden />
            </button>
            {accountOpen && (
              <div className="absolute right-0 top-11 w-60 bg-white border border-[#E6D9C5] rounded-xl shadow-xl admin-pop py-1.5 text-sm">
                <div className="px-4 py-2 border-b border-[#F0E7DA] mb-1">
                  <p className="font-semibold text-[#2B1A12] truncate">{profile?.name || 'Admin'}</p>
                  <p className="text-[#76685C] truncate">{profile?.email}</p>
                </div>
                <Link href="/admin/settings" className="flex items-center gap-2.5 px-4 py-2 text-[#49372B] hover:bg-[#FBF7F0]">
                  <Settings className="w-4 h-4" /> Profile & settings
                </Link>
                <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-4 py-2 text-[#49372B] hover:bg-[#FBF7F0]">
                  <ExternalLink className="w-4 h-4" /> View website
                </a>
                <button onClick={signOut} className="w-full flex items-center gap-2.5 px-4 py-2 text-[#B23C3C] hover:bg-[#FBEDEB] cursor-pointer">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            )}
          </div>
        </header>

        <main id="admin-main" className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {children}
        </main>
      </div>

      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

function SearchGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-2 py-1">
      <p className="px-2 py-1 text-xs font-medium text-[#76685C]">{title}</p>
      <ul>{children}</ul>
    </div>
  );
}

function SearchItem({ href, title, meta, onClick }: { href: string; title: string; meta: string; onClick: () => void }) {
  return (
    <li>
      <Link href={href} onClick={onClick} className="block px-2 py-2 rounded-lg hover:bg-[#FBF7F0]">
        <span className="block font-medium text-[#2B1A12] truncate">{title}</span>
        <span className="block text-xs text-[#76685C] truncate">{meta}</span>
      </Link>
    </li>
  );
}
