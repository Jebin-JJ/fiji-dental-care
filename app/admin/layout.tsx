"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  MessageSquare, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  User, 
  Search,
  ChevronRight,
  Settings,
  BookOpen,
  CheckCheck,
  Clock,
  CalendarDays,
  Mail,
  FileText
} from 'lucide-react';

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
  blogPosts: Array<{ id: string; title: string; slug: string; category: string }>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  
  // Hide layout completely on the login page
  const isLoginPage = pathname === '/admin/login';
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResults | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close overlays on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/admin/notifications');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setNotifications(result.notifications);
          const unread = result.notifications.filter((n: Notification) => !n.isRead).length;
          setUnreadCount(unread);
        }
      }
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  useEffect(() => {
    if (!isLoginPage) {
      fetchNotifications();
      // Poll every 15 seconds for live notifications/activities
      const interval = setInterval(fetchNotifications, 15000);
      return () => clearInterval(interval);
    }
  }, [pathname, isLoginPage]);

  // Global search trigger
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 1) {
        setIsSearching(true);
        try {
          const response = await fetch(`/api/admin/search?q=${encodeURIComponent(searchQuery)}`);
          if (response.ok) {
            const result = await response.json();
            if (result.success) {
              setSearchResults({
                appointments: result.appointments || [],
                enquiries: result.enquiries || [],
                blogPosts: result.blogPosts || []
              });
            }
          }
        } catch (err) {
          console.error('Error searching:', err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults(null);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const markAsRead = async (id: string, refType: string | null, refId: string | null) => {
    try {
      await fetch('/api/admin/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchNotifications();
      setNotificationsOpen(false);

      // Navigate to corresponding page
      if (refType === 'APPOINTMENT' && refId) {
        router.push(`/admin/appointments/${refId}`);
      } else if (refType === 'ENQUIRY' && refId) {
        router.push(`/admin/enquiries/${refId}`);
      } else if (refType === 'BLOG' && refId) {
        router.push(`/admin/blog`); // redirect to blog list
      }
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      const response = await fetch('/api/admin/notifications', {
        method: 'PUT'
      });
      if (response.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/admin/logout', {
        method: 'POST'
      });
      if (response.ok) {
        router.push('/admin/login');
        router.refresh();
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  const menuItems = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      badge: null
    },
    {
      name: 'Appointments',
      href: '/admin/appointments',
      icon: Calendar,
      badge: null // handled in page or layout counts if needed, but not required
    },
    {
      name: 'Enquiries',
      href: '/admin/enquiries',
      icon: MessageSquare,
      badge: null
    },
    {
      name: 'Blog',
      href: '/admin/blog',
      icon: BookOpen,
      badge: null
    },
    {
      name: 'Website Content',
      href: '/admin/content',
      icon: FileText,
      badge: null
    },
    {
      name: 'Offers',
      href: '/admin/offers',
      icon: Bell,
      badge: null
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      badge: null
    }
  ];

  // Helper date formatter
  const formatNotifTime = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    } catch {
      return dateStr;
    }
  };

  const hasResults = searchResults && (
    searchResults.appointments.length > 0 ||
    searchResults.enquiries.length > 0 ||
    searchResults.blogPosts.length > 0
  );

  return (
    <div className="min-h-screen bg-[#FFF8F0] dark:bg-[#1A120B] text-foreground flex font-sans select-none">
      
      {/* 1. Sidebar - Desktop Static */}
      <aside className="hidden lg:flex flex-col w-68 bg-[#2D2118] text-[#FFF8F0] border-r border-[#4A3428]/40 fixed inset-y-0 left-0 z-30">
        
        {/* Branding Logo */}
        <div className="p-6 border-b border-[#4A3428]/50 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
            <svg className="w-4.5 h-4.5" viewBox="0 0 48 48" fill="none">
              <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-serif font-bold text-base tracking-tight text-[#F8F3EB]">Fiji Dental Care</span>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-1.5 pt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive 
                    ? 'bg-accent text-[#2D2118] font-bold shadow-md shadow-accent/10' 
                    : 'text-[#E7D8C9]/80 hover:text-white hover:bg-[#4A3428]/55'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-[#2D2118]' : 'text-accent'}`} />
                  <span>{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer Profile & Logout */}
        <div className="p-4 border-t border-[#4A3428]/50 space-y-3">
          
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#4A3428]/30 hover:bg-[#4A3428]/50 transition-colors">
            <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/25 flex items-center justify-center text-accent">
              <User className="w-4.5 h-4.5" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[#F8F3EB] truncate font-serif">Clinic Manager</p>
              <p className="text-[10px] text-[#E7D8C9]/60 truncate">FDC Hosur Admin</p>
            </div>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-300 hover:text-red-200 hover:bg-red-950/20 transition-all duration-300 cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span>Sign Out</span>
          </button>

        </div>

      </aside>

      {/* 2. Drawer Menu - Mobile Sliding Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-68 bg-[#2D2118] text-[#FFF8F0] border-r border-[#4A3428]/40 flex flex-col h-full animate-slide-in">
            <div className="p-6 border-b border-[#4A3428]/50 flex justify-between items-center">
              <span className="font-serif font-bold text-base tracking-tight text-[#F8F3EB]">Fiji Dental</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg hover:bg-[#4A3428]"
              >
                <X className="w-5 h-5 text-accent" />
              </button>
            </div>
            
            <nav className="flex-1 p-4 space-y-1.5 pt-6">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
                
                return (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                      isActive 
                        ? 'bg-accent text-[#2D2118] font-bold shadow-md' 
                        : 'text-[#E7D8C9]/80 hover:text-white hover:bg-[#4A3428]/55'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4.5 h-4.5 text-accent" />
                      <span>{item.name}</span>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#4A3428]/50">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-300 hover:text-red-200 transition-all duration-300"
              >
                <LogOut className="w-4.5 h-4.5 text-red-400" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Main Workspace */}
      <div className="flex-1 min-w-0 lg:pl-68 flex flex-col">
        
        {/* Top Header */}
        <header className="h-16 border-b border-border/80 dark:border-white/5 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-20">
          
          {/* Left Title / Hamburger */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-xl border border-border bg-background hover:bg-secondary/15 transition-colors text-[#2D2118] dark:text-[#E7D8C9]"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <h2 className="text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] font-serif hidden sm:flex items-center gap-2">
              <span>Admin CRM</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground/60" />
              <span className="text-muted-foreground font-normal text-sm font-sans capitalize">
                {pathname === '/admin' 
                  ? 'Dashboard' 
                  : pathname.includes('appointments') 
                  ? 'Appointments' 
                  : pathname.includes('enquiries') 
                  ? 'Contact Enquiries'
                  : pathname.includes('blog')
                  ? 'Blog CMS'
                  : 'Settings'}
              </span>
            </h2>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-4">
            
            {/* Search Input Gated block */}
            <div ref={searchRef} className="hidden md:block relative w-48 lg:w-60">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/80" />
              <input 
                suppressHydrationWarning={true}
                type="text" 
                placeholder="Global CRM search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                className="w-full pl-9 pr-4 py-1.5 border border-border dark:border-white/5 rounded-xl bg-background/50 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
              />
              
              {/* Search dropdown results */}
              {searchFocused && (searchQuery.trim().length > 1 || isSearching) && (
                <div className="absolute right-0 top-10 w-[300px] max-h-[380px] overflow-y-auto bg-white dark:bg-slate-900 border border-border dark:border-white/5 rounded-2xl shadow-2xl p-4 space-y-4 animate-fade-in z-50 text-xs">
                  {isSearching ? (
                    <div className="flex items-center justify-center py-6 text-muted-foreground gap-2">
                      <svg className="animate-spin h-4 w-4 text-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Searching database...</span>
                    </div>
                  ) : !hasResults ? (
                    <div className="text-center py-6 text-muted-foreground font-semibold">
                      No results matched "{searchQuery}"
                    </div>
                  ) : (
                    <div className="space-y-4 text-left">
                      {/* Appointments matches */}
                      {searchResults.appointments.length > 0 && (
                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-bold tracking-wider text-accent uppercase flex items-center gap-1">
                            <CalendarDays className="w-3.5 h-3.5" /> Appointments
                          </h4>
                          <div className="divide-y divide-border/60">
                            {searchResults.appointments.map(apt => (
                              <Link 
                                key={apt.id} 
                                href={`/admin/appointments/${apt.id}`}
                                onClick={() => { setSearchQuery(''); setSearchFocused(false); }}
                                className="block py-2 hover:text-accent transition-colors font-sans"
                              >
                                <p className="font-bold font-serif">{apt.name}</p>
                                <p className="text-[10px] text-muted-foreground">{apt.bookingId} • {apt.service}</p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Enquiries matches */}
                      {searchResults.enquiries.length > 0 && (
                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-bold tracking-wider text-accent uppercase flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" /> Enquiries
                          </h4>
                          <div className="divide-y divide-border/60">
                            {searchResults.enquiries.map(enq => (
                              <Link 
                                key={enq.id} 
                                href={`/admin/enquiries/${enq.id}`}
                                onClick={() => { setSearchQuery(''); setSearchFocused(false); }}
                                className="block py-2 hover:text-accent transition-colors font-sans"
                              >
                                <p className="font-bold font-serif">{enq.name}</p>
                                <p className="text-[10px] text-muted-foreground">{enq.enquiryId} • {enq.subject}</p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Blog Posts matches */}
                      {searchResults.blogPosts.length > 0 && (
                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-bold tracking-wider text-accent uppercase flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5" /> Blog Posts
                          </h4>
                          <div className="divide-y divide-border/60">
                            {searchResults.blogPosts.map(post => (
                              <Link 
                                key={post.id} 
                                href={`/admin/blog`} // Redirect to Admin Blog CMS
                                onClick={() => { setSearchQuery(''); setSearchFocused(false); }}
                                className="block py-2 hover:text-accent transition-colors font-sans"
                              >
                                <p className="font-bold font-serif">{post.title}</p>
                                <p className="text-[10px] text-muted-foreground">{post.category}</p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notification Bell with Dropdown Popover */}
            <div ref={notificationsRef} className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-full hover:bg-secondary/15 transition-colors cursor-pointer text-[#2D2118] dark:text-[#E7D8C9]"
                aria-label="Notification Center"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-accent text-[9px] font-black text-[#2D2118] leading-none animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Popover Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 top-10 w-[320px] max-h-[420px] bg-white dark:bg-slate-900 border border-border dark:border-white/5 rounded-2xl shadow-2xl p-4 z-50 flex flex-col justify-between animate-fade-in text-xs text-left">
                  
                  {/* Popover Header */}
                  <div className="flex justify-between items-center border-b border-border/80 pb-2.5">
                    <span className="font-bold font-serif text-sm text-[#4A3428] dark:text-[#E7D8C9]">DB System Alerts</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-[10px] font-black text-accent hover:underline flex items-center gap-1 uppercase tracking-wider cursor-pointer"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                      </button>
                    )}
                  </div>

                  {/* Popover List */}
                  <div className="flex-1 overflow-y-auto max-h-[300px] divide-y divide-border/60 py-2">
                    {notifications.length === 0 ? (
                      <div className="text-center py-10 text-muted-foreground italic font-semibold">
                        No notifications received.
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div 
                          key={notif.id}
                          onClick={() => markAsRead(notif.id, notif.referenceType, notif.referenceId)}
                          className={`py-3 px-2 flex flex-col gap-1 cursor-pointer transition-colors rounded-xl ${
                            notif.isRead 
                              ? 'hover:bg-secondary/5 text-muted-foreground' 
                              : 'bg-accent/5 hover:bg-accent/10 text-foreground font-semibold'
                          }`}
                        >
                          <div className="flex justify-between items-center text-[9px] uppercase tracking-wider">
                            <span className="text-accent font-bold">{notif.type.replace('_', ' ')}</span>
                            {!notif.isRead && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                          </div>
                          <p className="text-xs leading-relaxed font-sans">{notif.description}</p>
                          <span className="text-[9px] text-muted-foreground/60 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" /> {formatNotifTime(notif.createdAt)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                </div>
              )}
            </div>

            <div className="h-6 w-[1px] bg-border dark:bg-white/5" />

            {/* Profile trigger */}
            <Link href="/admin/settings" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full border border-accent/25 bg-[#F8F3EB] dark:bg-[#2D2118]/25 flex items-center justify-center text-accent text-sm font-serif font-black shadow-sm uppercase">
                A
              </div>
              <span className="text-xs font-semibold text-foreground/85 hidden sm:inline">Admin User</span>
            </Link>

          </div>

        </header>

        {/* Dashboard Pages Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto relative">
          {children}
        </main>

      </div>

    </div>
  );
}
