import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Activity,
  FileText,
  PlusCircle,
  Bell,
  PenTool
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  // 1. Fetch live appointment stats counts from Prisma DB
  const totalAppointments = await prisma.appointment.count();
  const pendingAppointments = await prisma.appointment.count({ where: { status: 'Pending' } });
  const confirmedAppointments = await prisma.appointment.count({ where: { status: 'Confirmed' } });
  const completedAppointments = await prisma.appointment.count({ where: { status: 'Completed' } });
  const cancelledAppointments = await prisma.appointment.count({ where: { status: 'Cancelled' } });
  const newEnquiries = await prisma.enquiry.count({ where: { status: 'New' } });

  // 2. Fetch last 5 recent appointments
  const recentAppointments = await prisma.appointment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  // 3. Today's Schedule Query
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = await prisma.appointment.findMany({
    where: { date: todayStr },
    orderBy: { time: 'asc' },
  });

  // Calculate available/booked counts for today's dynamic slots
  const todayDateObj = new Date(`${todayStr}T00:00:00`);
  const todayDay = todayDateObj.getDay();
  let todayAllowedSlots: string[] = [];
  if (todayDay === 0) {
    todayAllowedSlots = [];
  } else if (todayDay === 2) {
    todayAllowedSlots = ['4:00 PM', '5:00 PM', '6:00 PM'];
  } else {
    todayAllowedSlots = ['11:00 AM', '12:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];
  }
  const todayBookedAppointmentsCount = todayAppointments.filter((apt: { status: string }) => apt.status !== 'Cancelled').length;
  const todayAvailableSlotsCount = Math.max(0, todayAllowedSlots.length - todayBookedAppointmentsCount);

  // 4. Fetch Blog Statistics
  const totalBlogPosts = await prisma.blogPost.count();
  const publishedBlogPosts = await prisma.blogPost.count({ where: { status: 'Published' } });
  const draftBlogPosts = await prisma.blogPost.count({ where: { status: 'Draft' } });
  
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const blogPublishedThisMonth = await prisma.blogPost.count({
    where: {
      status: 'Published',
      publishedAt: { gte: startOfMonth },
    },
  });

  const latestPublishedPost = await prisma.blogPost.findFirst({
    where: { status: 'Published' },
    orderBy: { publishedAt: 'desc' },
  });

  const recentBlogPosts = await prisma.blogPost.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true },
    take: 3,
  });

  // 5. Fetch Recent Notifications
  const recentNotifications = await prisma.notification.findMany({
    orderBy: { createdAt: 'desc' },
    take: 4,
  });

  // 6. Fetch Service distribution for SVG chart
  const serviceCounts = await prisma.appointment.groupBy({
    by: ['service'],
    _count: {
      id: true,
    },
  });

  // Format service counts for visual display
  const chartData = serviceCounts.map(item => ({
    name: item.service,
    count: item._count.id,
  })).sort((a, b) => b.count - a.count);

  const maxCount = chartData.length > 0 ? Math.max(...chartData.map(d => d.count)) : 1;

  // Calculate percentages for status distribution bar
  const pctPending = totalAppointments > 0 ? (pendingAppointments / totalAppointments) * 100 : 0;
  const pctConfirmed = totalAppointments > 0 ? (confirmedAppointments / totalAppointments) * 100 : 0;
  const pctCompleted = totalAppointments > 0 ? (completedAppointments / totalAppointments) * 100 : 0;
  const pctCancelled = totalAppointments > 0 ? (cancelledAppointments / totalAppointments) * 100 : 0;

  // Helper to format Date strings
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const formatNotifTime = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-8 font-sans pb-12 select-none">
      
      {/* Page Header banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase font-sans">CRM CLINICAL SYSTEM</span>
          <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Clinic Management Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/appointments">
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 rounded-xl text-xs uppercase tracking-wider font-semibold">
              Manage Bookings
            </Button>
          </Link>
          <Link href="/admin/enquiries">
            <Button variant="premium" className="bg-[#4A3428] text-white hover:bg-[#6B4F3F] border border-[#C9A66B]/25 rounded-xl text-xs uppercase tracking-wider font-bold">
              Review Enquiries
            </Button>
          </Link>
        </div>
      </div>

      {/* 1. Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        
        {/* Card 1: Total Appointments */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">Total Bookings</span>
            <Calendar className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-[#4A3428] dark:text-[#E7D8C9]">{totalAppointments}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 flex items-center gap-1 font-semibold">
              <Activity className="w-3 h-3 text-emerald-500" /> Active database records
            </p>
          </div>
        </div>

        {/* Card 2: Pending Appointments */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">Pending</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-amber-600 dark:text-amber-500">{pendingAppointments}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 font-semibold">Awaiting confirmations</p>
          </div>
        </div>

        {/* Card 3: Confirmed Appointments */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">Confirmed</span>
            <CheckCircle2 className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-[#C9A66B]">{confirmedAppointments}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 font-semibold">Scheduled slots</p>
          </div>
        </div>

        {/* Card 4: Completed Appointments */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-emerald-600 dark:text-emerald-500">{completedAppointments}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 font-semibold">Archived treatments</p>
          </div>
        </div>

        {/* Card 5: Cancelled Appointments */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">Cancelled</span>
            <XCircle className="w-4 h-4 text-red-500" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-red-600 dark:text-red-500">{cancelledAppointments}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 font-semibold">Released hours</p>
          </div>
        </div>

        {/* Card 6: New Enquiries */}
        <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-5 rounded-2xl border border-border/80 dark:border-white/5 space-y-2 flex flex-col justify-between hover:scale-[1.01] transition-transform shadow-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-[10px] font-bold tracking-wider uppercase">New Messages</span>
            <MessageSquare className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="text-3xl font-serif font-black text-[#6B4F3F] dark:text-[#E7D8C9]">{newEnquiries}</h3>
            <p className="text-[10px] text-muted-foreground/80 mt-1 font-semibold">Unresolved requests</p>
          </div>
        </div>

      </div>

      {/* 2. Today's Schedule & Quick Actions Dual Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Today's Schedule */}
        <div id="today-schedule" className="lg:col-span-8 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-accent animate-pulse" /> Today's Schedule
            </h3>
            <p className="text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>Clinical appointments calendar roster for {formatDate(todayStr)}.</span>
              <span className="text-[10px] font-bold text-accent px-2 py-0.5 bg-[#F8F3EB] dark:bg-[#2D2118] border border-border dark:border-white/5 rounded-full inline-block shrink-0">
                {todayAvailableSlotsCount} Available / {todayBookedAppointmentsCount} Booked Slots
              </span>
            </p>
          </div>

          <div className="flex-grow space-y-3.5 my-2">
            {todayAppointments.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 text-muted-foreground italic space-y-2">
                <Calendar className="w-8 h-8 text-muted-foreground/50" />
                <p className="text-xs font-semibold">No appointments scheduled for today.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/60">
                {todayAppointments.map((apt) => {
                  let statusBadge = 'bg-amber-500/10 text-amber-600 border-amber-500/20';
                  if (apt.status === 'Confirmed') statusBadge = 'bg-accent/15 text-[#C9A66B] border-accent/20';
                  if (apt.status === 'Completed') statusBadge = 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
                  
                  return (
                    <div key={apt.id} className="py-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-sans">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-accent font-bold bg-accent/5 px-2 py-0.5 rounded border border-accent/15">{apt.time}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wider ${statusBadge}`}>
                            {apt.status}
                          </span>
                        </div>
                        <p className="font-bold text-foreground font-serif text-sm">{apt.name}</p>
                        <p className="text-[10px] text-muted-foreground">{apt.service} • Doctor: {apt.preferredDoctor}</p>
                      </div>
                      <Link href={`/admin/appointments/${apt.id}`}>
                        <Button variant="outline" className="h-8 px-4 text-[10px] border-border hover:bg-secondary/15 rounded-lg font-bold uppercase tracking-wider text-accent shrink-0">
                          Edit Profile
                        </Button>
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick Actions Block */}
        <div className="lg:col-span-4 bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9]">Quick Actions</h3>
            <p className="text-xs text-muted-foreground">Shortcuts for clinic operators to execute tasks.</p>
          </div>

          <div className="space-y-3.5 flex-grow pt-4">
            <Link href="/admin/appointments" className="block">
              <Button className="w-full justify-start gap-2.5 bg-white dark:bg-slate-900 border border-border text-foreground hover:bg-secondary/10 py-5 rounded-xl text-xs font-bold font-sans cursor-pointer text-left">
                <Calendar className="w-4 h-4 text-accent" />
                <span>View Appointments</span>
              </Button>
            </Link>

            <Link href="#today-schedule" className="block">
              <Button className="w-full justify-start gap-2.5 bg-white dark:bg-slate-900 border border-border text-foreground hover:bg-secondary/10 py-5 rounded-xl text-xs font-bold font-sans cursor-pointer text-left">
                <Clock className="w-4 h-4 text-accent" />
                <span>View Today's Schedule</span>
              </Button>
            </Link>

            <Link href="/admin/enquiries" className="block">
              <Button className="w-full justify-start gap-2.5 bg-white dark:bg-slate-900 border border-border text-foreground hover:bg-secondary/10 py-5 rounded-xl text-xs font-bold font-sans cursor-pointer text-left">
                <MessageSquare className="w-4 h-4 text-accent" />
                <span>Review Enquiries</span>
              </Button>
            </Link>

            <Link href="/admin/blog/new" className="block">
              <Button className="w-full justify-start gap-2.5 bg-[#4A3428] hover:bg-[#6B4F3F] text-white py-5 rounded-xl text-xs font-bold font-sans cursor-pointer text-left border border-[#C9A66B]/20">
                <PlusCircle className="w-4 h-4 text-accent" />
                <span>Create Blog Post</span>
              </Button>
            </Link>
          </div>
        </div>

      </div>

      {/* 3. Visual Distributions & Trends (CSS/SVG Visualization) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Stacked status distribution */}
        <div className="lg:col-span-6 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-accent">
              <TrendingUp className="w-4 h-4" />
              <h4 className="text-xs font-bold tracking-wider uppercase">Appointments Status Distribution</h4>
            </div>
            <p className="text-xs text-muted-foreground">Relative percentages of booking status outcomes.</p>
          </div>

          {/* Staggered progress bar */}
          <div className="space-y-4">
            <div className="w-full h-4 rounded-full overflow-hidden flex bg-secondary/15">
              {totalAppointments === 0 ? (
                <div className="w-full h-full bg-secondary/20 flex items-center justify-center text-[10px] text-muted-foreground">No bookings stored</div>
              ) : (
                <>
                  {pctPending > 0 && <div className="h-full bg-amber-500 transition-all" style={{ width: `${pctPending}%` }} title={`Pending: ${pendingAppointments}`} />}
                  {pctConfirmed > 0 && <div className="h-full bg-[#C9A66B] transition-all" style={{ width: `${pctConfirmed}%` }} title={`Confirmed: ${confirmedAppointments}`} />}
                  {pctCompleted > 0 && <div className="h-full bg-emerald-600 transition-all" style={{ width: `${pctCompleted}%` }} title={`Completed: ${completedAppointments}`} />}
                  {pctCancelled > 0 && <div className="h-full bg-red-500 transition-all" style={{ width: `${pctCancelled}%` }} title={`Cancelled: ${cancelledAppointments}`} />}
                </>
              )}
            </div>

            {/* Labels Legend */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-500 shrink-0" />
                <span>Pending ({pendingAppointments})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-[#C9A66B] shrink-0" />
                <span>Confirmed ({confirmedAppointments})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-600 shrink-0" />
                <span>Completed ({completedAppointments})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-red-500 shrink-0" />
                <span>Cancelled ({cancelledAppointments})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: SVG Bar Chart for services counts */}
        <div className="lg:col-span-6 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 space-y-6">
          <div className="space-y-1">
            <h4 className="text-xs font-bold tracking-wider uppercase text-accent">Bookings by Dental Service</h4>
            <p className="text-xs text-muted-foreground">Volume count categorized by clinical treatment.</p>
          </div>

          <div className="space-y-3.5">
            {chartData.length === 0 ? (
              <p className="text-xs text-muted-foreground/60 text-center py-6">No treatment services booked yet.</p>
            ) : (
              chartData.slice(0, 4).map((d) => {
                const widthPct = (d.count / maxCount) * 80 + 20; // min 20% width to display name
                return (
                  <div key={d.name} className="space-y-1 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span className="text-foreground/90">{d.name}</span>
                      <span className="text-accent font-bold">{d.count}</span>
                    </div>
                    <div className="w-full h-2 bg-secondary/15 rounded-full overflow-hidden">
                      <div className="h-full bg-[#4A3428] dark:bg-[#C9A66B] rounded-full transition-all" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

      {/* 4. Blog Statistics & Recent Posts split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Blog Statistics Grid */}
        <div className="lg:col-span-4 bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
              <PenTool className="w-4.5 h-4.5 text-accent" /> Blog Statistics
            </h3>
            <p className="text-xs text-muted-foreground">Volume metrics for published and draft articles.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-grow pt-4 text-xs font-sans">
            <div className="p-3 bg-white dark:bg-slate-900/60 rounded-2xl border border-border/80">
              <p className="text-muted-foreground text-[10px] font-bold uppercase">Total Posts</p>
              <h4 className="text-xl font-bold text-foreground mt-1 font-serif">{totalBlogPosts}</h4>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900/60 rounded-2xl border border-border/80">
              <p className="text-muted-foreground text-[10px] font-bold uppercase">Published</p>
              <h4 className="text-xl font-bold text-emerald-600 mt-1 font-serif">{publishedBlogPosts}</h4>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900/60 rounded-2xl border border-border/80">
              <p className="text-muted-foreground text-[10px] font-bold uppercase">Drafts</p>
              <h4 className="text-xl font-bold text-amber-500 mt-1 font-serif">{draftBlogPosts}</h4>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900/60 rounded-2xl border border-border/80">
              <p className="text-muted-foreground text-[10px] font-bold uppercase">This Month</p>
              <h4 className="text-xl font-bold text-accent mt-1 font-serif">{blogPublishedThisMonth}</h4>
            </div>
          </div>

          {latestPublishedPost && (
            <div className="mt-4 pt-3 border-t border-border/60 text-[10px] text-muted-foreground">
              <span className="font-bold text-accent">LATEST ARTICLE:</span> {latestPublishedPost.title} ({formatDate(latestPublishedPost.publishedAt?.toISOString() || '')})
            </div>
          )}
        </div>

        {/* Center: Recent Blog Posts */}
        <div className="lg:col-span-5 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
              <FileText className="w-4.5 h-4.5 text-accent" /> Recent Blog Posts
            </h3>
            <p className="text-xs text-muted-foreground">Latest articles written in the Blog CMS.</p>
          </div>

          <div className="flex-grow space-y-3.5 pt-4 text-xs font-sans">
            {recentBlogPosts.length === 0 ? (
              <p className="italic text-muted-foreground text-center py-6">No articles written yet.</p>
            ) : (
              recentBlogPosts.map((post) => (
                <div key={post.id} className="flex justify-between items-center gap-2 border-b border-border/50 pb-2 last:border-b-0">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold tracking-wider text-accent uppercase">{post.category?.name || post.categoryName || 'General Dentistry'}</span>
                    <h4 className="font-bold font-serif text-foreground leading-snug">{post.title}</h4>
                    <p className="text-[10px] text-muted-foreground font-mono">{post.status} • Author: {post.author}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black border uppercase tracking-wider ${
                    post.status === 'Published' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                  }`}>
                    {post.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Recent Notifications Alert Tray */}
        <div className="lg:col-span-3 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9] flex items-center gap-2">
              <Bell className="w-4.5 h-4.5 text-accent" /> Alert Timeline
            </h3>
            <p className="text-xs text-muted-foreground">Recent database logging alerts.</p>
          </div>

          <div className="flex-grow space-y-3 pt-4 text-[11px] font-sans">
            {recentNotifications.length === 0 ? (
              <p className="italic text-muted-foreground text-center py-6">No system alerts logged.</p>
            ) : (
              recentNotifications.map((notif) => (
                <div key={notif.id} className="space-y-0.5 leading-relaxed">
                  <div className="flex justify-between items-center text-[8px] font-bold uppercase tracking-wider text-accent">
                    <span>{notif.type.replace('_', ' ')}</span>
                    {!notif.isRead && <span className="w-1 h-1 rounded-full bg-accent" />}
                  </div>
                  <p className="text-foreground/90">{notif.description}</p>
                  <p className="text-[9px] text-muted-foreground/60 font-mono">{formatNotifTime(notif.createdAt)}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* 5. Recent Bookings Table */}
      <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 space-y-6">
        
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h4 className="text-sm font-bold tracking-wider uppercase text-accent font-serif">Recent Appointment Requests</h4>
            <p className="text-xs text-muted-foreground">Latest consultations registered through the public scheduling forms.</p>
          </div>
          <Link href="/admin/appointments" className="text-xs font-bold text-accent hover:underline flex items-center gap-1 uppercase tracking-wider">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border dark:border-white/5">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8F3EB] dark:bg-[#2D2118]/50 border-b border-border dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                <th className="p-4">Patient Name</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Service</th>
                <th className="p-4">Preferred Date</th>
                <th className="p-4">Preferred Time</th>
                <th className="p-4">Preferred Doctor</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4">Created At</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-muted-foreground/60 italic font-semibold">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                recentAppointments.map((apt) => {
                  let statusColor = 'bg-amber-500/10 text-amber-600 border-amber-500/25';
                  if (apt.status === 'Confirmed') statusColor = 'bg-accent/15 text-[#C9A66B] border-accent/20';
                  if (apt.status === 'Completed') statusColor = 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25';
                  if (apt.status === 'Cancelled') statusColor = 'bg-red-500/10 text-red-600 border-red-500/25';

                  return (
                    <tr 
                      key={apt.id} 
                      className="border-b border-border/60 dark:border-white/5 hover:bg-secondary/5 transition-colors font-sans"
                    >
                      <td className="p-4 font-bold text-foreground font-serif">{apt.name}</td>
                      <td className="p-4 text-muted-foreground font-mono">{apt.phone}</td>
                      <td className="p-4 text-muted-foreground font-semibold">{apt.service}</td>
                      <td className="p-4 text-muted-foreground">{formatDate(apt.date)}</td>
                      <td className="p-4 text-muted-foreground">{apt.time}</td>
                      <td className="p-4 text-muted-foreground">{apt.preferredDoctor}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${statusColor}`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground/60">{formatDate(apt.createdAt.toISOString())}</td>
                      <td className="p-4 text-center">
                        <Link href={`/admin/appointments/${apt.id}`}>
                          <Button variant="outline" className="h-7 px-3 text-[10px] border-border hover:bg-secondary/15 rounded-lg font-bold uppercase tracking-wider text-accent">
                            View Profile
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
