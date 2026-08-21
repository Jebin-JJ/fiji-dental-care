"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Trash2, 
  Eye, 
  Check, 
  X, 
  AlertTriangle,
  AlertCircle,
  Calendar as CalendarIcon,
  List,
  ChevronLeft,
  ChevronRight,
  Download,
  Clock
} from 'lucide-react';

interface Appointment {
  id: string;
  bookingId: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string; // YYYY-MM-DD
  time: string;
  preferredDoctor: string;
  notes: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function AppointmentsAdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter and Search States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [serviceFilter, setServiceFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'OLDEST'>('NEWEST');

  // View Mode: List vs Calendar
  const [viewMode, setViewMode] = useState<'LIST' | 'CALENDAR'>('LIST');
  
  // Calendar Navigation States
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number | null>(null);

  // Deletion Modal State
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch appointments list
  const fetchAppointments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/appointments');
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAppointments(result.appointments);
        } else {
          setError(result.error || 'Failed to load appointments.');
        }
      } else {
        if (response.status === 401) {
          setError('Unauthorized. Redirecting to login...');
          window.location.href = '/admin/login';
        } else {
          setError('Failed to fetch records from the server.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred while loading data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Action status changes
  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/appointments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAppointments(prev => 
            prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt)
          );
        }
      } else {
        alert('Failed to update status on the server.');
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Connection error. Failed to save status.');
    }
  };

  // Action delete request
  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/appointments/${deleteConfirmId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAppointments(prev => prev.filter(apt => apt.id !== deleteConfirmId));
          setDeleteConfirmId(null);
        }
      } else {
        alert('Failed to delete appointment.');
      }
    } catch (err) {
      console.error('Error deleting:', err);
      alert('Connection error. Failed to delete.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Get unique services for filters
  const uniqueServices = Array.from(new Set(appointments.map(apt => apt.service)));

  // Filter & Sort Logic for LIST VIEW
  const filteredAppointments = appointments
    .filter(apt => {
      const matchesSearch = 
        apt.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        apt.bookingId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'ALL' || apt.status === statusFilter;
      const matchesService = serviceFilter === 'ALL' || apt.service === serviceFilter;
      const matchesDate = !dateFilter || apt.date === dateFilter;

      return matchesSearch && matchesStatus && matchesService && matchesDate;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'NEWEST' ? dateB - dateA : dateA - dateB;
    });

  // Helper date formatters
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-accent/15 text-[#C9A66B] border-accent/20';
      case 'Completed': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      case 'Cancelled': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
    }
  };

  // --- CALENDAR GENERATION LOGIC ---
  const currentYear = calendarDate.getFullYear();
  const currentMonth = calendarDate.getMonth(); // 0-indexed

  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sunday, 6 is Saturday

  const calendarDaysArray: Array<{ day: number | null; dateString: string | null }> = [];
  
  // Fill initial empty cells
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDaysArray.push({ day: null, dateString: null });
  }

  // Fill real days
  for (let d = 1; d <= daysInMonth; d++) {
    const dStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    calendarDaysArray.push({ day: d, dateString: dStr });
  }

  const prevMonth = () => {
    setCalendarDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedCalendarDay(null);
  };

  const nextMonth = () => {
    setCalendarDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedCalendarDay(null);
  };

  const handleDaySelect = (dayNum: number | null) => {
    if (dayNum) setSelectedCalendarDay(dayNum);
  };

  // Set default selected calendar day to today if it's the current month
  useEffect(() => {
    const today = new Date();
    if (today.getFullYear() === currentYear && today.getMonth() === currentMonth) {
      setSelectedCalendarDay(today.getDate());
    } else {
      setSelectedCalendarDay(1); // default to first day of selected month
    }
  }, [calendarDate]);

  // Appointments on currently selected calendar day (for details sidebar/panel)
  const selectedDateStr = selectedCalendarDay 
    ? `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(selectedCalendarDay).padStart(2, '0')}`
    : '';

  const dayAppointments = appointments.filter(apt => apt.date === selectedDateStr);

  return (
    <div className="space-y-8 font-sans pb-12 select-none">
      
      {/* 1. Page Header with Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase font-sans">PATIENT ADMINISTRATION</span>
          <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Appointment Bookings</h1>
        </div>

        {/* View Mode Toggle & CSV Export Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <Link href="/admin/appointments/availability">
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-secondary/15 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5"
            >
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>Availability Roster</span>
            </Button>
          </Link>

          <div className="flex bg-[#F8F3EB] dark:bg-[#2D2118]/50 p-1 rounded-xl border border-border/80">
            <button
              onClick={() => setViewMode('LIST')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'LIST' 
                  ? 'bg-accent text-[#2D2118] shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('CALENDAR')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'CALENDAR' 
                  ? 'bg-accent text-[#2D2118] shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </button>
          </div>

          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-secondary/15 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 ml-auto sm:ml-0"
            onClick={() => window.open('/api/admin/export/appointments', '_blank')}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Export CSV</span>
          </Button>
        </div>
      </div>

      {/* 2. Error Display */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* 3. Render content based on View Mode */}
      {viewMode === 'LIST' ? (
        <>
          {/* SEARCH & FILTERS TOOLBAR */}
          <div className="bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 border border-border dark:border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl space-y-4 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 items-end">
              
              {/* Search Box */}
              <div className="sm:col-span-2 lg:col-span-4 space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Search Patient / Booking ID</label>
                <div className="relative">
                  <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/80" />
                  <input 
                    type="text"
                    placeholder="e.g. Ramesh Kumar or FDC-..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Status Dropdown */}
              <div className="lg:col-span-2 space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Status</label>
                <select
                  className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="ALL">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Service Dropdown */}
              <div className="lg:col-span-2 space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Dental Service</label>
                <select
                  className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                >
                  <option value="ALL">All Services</option>
                  {uniqueServices.map(svc => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
              </div>

              {/* Date Filter */}
              <div className="lg:col-span-2 space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Filter Date</label>
                <input 
                  type="date"
                  className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer text-foreground"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                />
              </div>

              {/* Sorting */}
              <div className="lg:col-span-2 space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Sort Order</label>
                <select
                  className="w-full px-3 py-2.5 rounded-xl border border-border dark:border-white/5 bg-background/60 text-xs focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer font-semibold text-accent"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                >
                  <option value="NEWEST">Newest First</option>
                  <option value="OLDEST">Oldest First</option>
                </select>
              </div>

            </div>

            {/* Clear filters trigger */}
            {(searchTerm || statusFilter !== 'ALL' || serviceFilter !== 'ALL' || dateFilter) && (
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('ALL');
                    setServiceFilter('ALL');
                    setDateFilter('');
                  }}
                  className="text-[10px] font-black text-accent hover:underline flex items-center gap-1 uppercase tracking-wider cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Clear active filters
                </button>
              </div>
            )}
          </div>

          {/* LIST REGISTRY TABLE */}
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="h-16 w-full rounded-2xl bg-secondary/10 dark:bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-4">
              <div className="flex justify-between items-center text-xs text-muted-foreground font-semibold">
                <span>Showing {filteredAppointments.length} of {appointments.length} appointments</span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-border dark:border-white/5 bg-background/30">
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
                      <th className="p-4 text-center">Quick Actions</th>
                      <th className="p-4 text-center">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="p-12 text-center text-muted-foreground/60 italic font-semibold">
                          No appointments found matching filters.
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((apt) => (
                        <tr 
                          key={apt.id} 
                          className="border-b border-border/60 dark:border-white/5 hover:bg-secondary/5 transition-colors"
                        >
                          <td className="p-4 font-bold text-foreground font-serif text-sm">{apt.name}</td>
                          <td className="p-4 text-muted-foreground font-mono">{apt.phone}</td>
                          <td className="p-4 text-muted-foreground font-semibold">{apt.service}</td>
                          <td className="p-4 text-muted-foreground">{formatDate(apt.date)}</td>
                          <td className="p-4 text-muted-foreground">{apt.time}</td>
                          <td className="p-4 text-muted-foreground">{apt.preferredDoctor}</td>
                          <td className="p-4 text-center">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase tracking-wider ${getStatusBadgeColor(apt.status)}`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => updateStatus(apt.id, 'Confirmed')}
                                disabled={apt.status === 'Confirmed'}
                                className={`p-1.5 rounded-md hover:bg-secondary/15 transition-all text-[#C9A66B] cursor-pointer ${
                                  apt.status === 'Confirmed' ? 'opacity-30 cursor-not-allowed' : ''
                                }`}
                                title="Confirm Appointment"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => updateStatus(apt.id, 'Completed')}
                                disabled={apt.status === 'Completed'}
                                className={`p-1.5 rounded-md hover:bg-secondary/15 transition-all text-emerald-500 cursor-pointer ${
                                  apt.status === 'Completed' ? 'opacity-30 cursor-not-allowed' : ''
                                }`}
                                title="Complete Appointment"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => updateStatus(apt.id, 'Cancelled')}
                                disabled={apt.status === 'Cancelled'}
                                className={`p-1.5 rounded-md hover:bg-secondary/15 transition-all text-red-500 cursor-pointer ${
                                  apt.status === 'Cancelled' ? 'opacity-30 cursor-not-allowed' : ''
                                }`}
                                title="Cancel Appointment"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <Link href={`/admin/appointments/${apt.id}`}>
                                <Button variant="outline" className="h-8 w-8 p-0 border-border hover:bg-secondary/15 rounded-lg text-accent" title="View Profile Details">
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                              </Link>
                              <Button 
                                variant="outline"
                                onClick={() => setDeleteConfirmId(apt.id)}
                                className="h-8 w-8 p-0 border-border hover:bg-red-500/10 rounded-lg text-red-500 cursor-pointer"
                                title="Delete Appointment"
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
        </>
      ) : (
        /* CALENDAR VIEW GRID */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Monthly Grid Calendar (8 cols) */}
          <div className="lg:col-span-8 bg-white/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6">
            
            {/* Calendar header selectors */}
            <div className="flex justify-between items-center pb-2">
              <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9]">
                {monthNames[currentMonth]} {currentYear}
              </h3>
              
              <div className="flex items-center gap-2 bg-[#F8F3EB] dark:bg-[#2D2118]/50 p-1 rounded-xl border border-border/80">
                <button 
                  onClick={prevMonth}
                  className="p-1.5 rounded-lg hover:bg-secondary/20 text-[#2D2118] dark:text-[#E7D8C9] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setCalendarDate(new Date())}
                  className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-secondary/20 text-[#2D2118] dark:text-[#E7D8C9] cursor-pointer"
                >
                  Today
                </button>
                <button 
                  onClick={nextMonth}
                  className="p-1.5 rounded-lg hover:bg-secondary/20 text-[#2D2118] dark:text-[#E7D8C9] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Days Grid */}
            <div className="space-y-1">
              
              {/* Day Headers (Sun - Sat) */}
              <div className="grid grid-cols-7 text-center text-[9px] font-black uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-2">
                <div>Sun</div>
                <div>Mon</div>
                <div>Tue</div>
                <div>Wed</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
              </div>

              {/* Monthly Cells */}
              <div className="grid grid-cols-7 gap-1 md:gap-1.5 pt-1">
                {calendarDaysArray.map((cell, idx) => {
                  const hasDay = cell.day !== null;
                  const isSelected = cell.day === selectedCalendarDay;
                  
                  // Filter appointments for this day cell
                  const dayApts = appointments.filter(apt => apt.date === cell.dateString);
                  
                  // Style today's cell differently
                  const today = new Date();
                  const isToday = today.getFullYear() === currentYear && 
                                  today.getMonth() === currentMonth && 
                                  today.getDate() === cell.day;

                  return (
                    <div 
                      key={idx}
                      onClick={() => handleDaySelect(cell.day)}
                      className={`min-h-[75px] md:min-h-[90px] p-1.5 rounded-xl border flex flex-col justify-between transition-all select-none ${
                        !hasDay 
                          ? 'bg-transparent border-transparent pointer-events-none' 
                          : isSelected
                          ? 'bg-accent/10 border-accent/60 ring-1 ring-accent'
                          : isToday
                          ? 'bg-accent/5 border-[#C9A66B]/30 hover:bg-[#F8F3EB] dark:hover:bg-[#2D2118]/25'
                          : 'bg-white dark:bg-slate-900 border-border dark:border-white/5 hover:bg-[#F8F3EB] dark:hover:bg-[#2D2118]/25'
                      } ${hasDay ? 'cursor-pointer' : ''}`}
                    >
                      {/* Day Number */}
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-bold ${
                          isToday 
                            ? 'text-accent bg-[#4A3428] w-5 h-5 rounded-full flex items-center justify-center font-serif text-[9px] font-black' 
                            : isSelected 
                            ? 'text-accent font-black' 
                            : 'text-foreground/80'
                        }`}>
                          {cell.day}
                        </span>
                        
                        {/* Dot indicator for mobile */}
                        {dayApts.length > 0 && (
                          <span className="lg:hidden w-1.5 h-1.5 rounded-full bg-accent" />
                        )}
                      </div>

                      {/* Desktop stacked items details (visible lg up) */}
                      <div className="hidden lg:flex flex-col gap-1 overflow-y-auto max-h-[50px] mt-1 pr-0.5">
                        {dayApts.slice(0, 2).map(apt => (
                          <div 
                            key={apt.id} 
                            className={`p-0.5 rounded text-[8px] truncate leading-tight border font-sans ${
                              apt.status === 'Confirmed' 
                                ? 'bg-accent/10 border-accent/20 text-[#C9A66B]' 
                                : apt.status === 'Completed'
                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
                                : apt.status === 'Cancelled'
                                ? 'bg-red-500/10 border-red-500/20 text-red-600'
                                : 'bg-amber-500/10 border-amber-500/20 text-amber-600'
                            }`}
                            title={`${apt.name} (${apt.time})`}
                          >
                            {apt.name.split(' ')[0]} - {apt.service.split(' ')[0]}
                          </div>
                        ))}
                        {dayApts.length > 2 && (
                          <span className="text-[7px] text-muted-foreground/80 text-center font-bold font-mono">+{dayApts.length - 2} more</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* Right Side: Appointments list for Selected Day (4 cols) */}
          <div className="lg:col-span-4 bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-6 rounded-3xl border border-border dark:border-white/5 shadow-sm space-y-6 flex flex-col justify-between">
            
            <div className="space-y-1.5 border-b border-border/80 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#4A3428] dark:text-[#E7D8C9]">
                Day's Schedule
              </h3>
              <p className="text-[10px] text-accent uppercase font-black tracking-widest">
                {selectedCalendarDay ? `${monthNames[currentMonth]} ${selectedCalendarDay}, ${currentYear}` : 'Select a date'}
              </p>
            </div>

            {/* List panel */}
            <div className="flex-grow space-y-3.5 my-4">
              {dayAppointments.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 text-muted-foreground italic space-y-2">
                  <CalendarIcon className="w-8 h-8 text-muted-foreground/30" />
                  <p className="text-xs">No appointments scheduled for this date.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {dayAppointments.map(apt => (
                    <div 
                      key={apt.id} 
                      className="bg-white dark:bg-slate-900/60 p-3 rounded-2xl border border-border dark:border-white/5 space-y-2.5 shadow-sm text-xs"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono font-bold text-accent">{apt.time}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black border uppercase tracking-wider ${getStatusBadgeColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                      
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-foreground font-serif text-sm">{apt.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{apt.service}</p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/80 border-t border-border/60 pt-2 font-semibold">
                        <Clock className="w-3.5 h-3.5" /> MD: {apt.preferredDoctor}
                      </div>

                      <div className="pt-1 flex gap-2">
                        <Link href={`/admin/appointments/${apt.id}`} className="flex-1">
                          <Button variant="outline" className="w-full h-8 text-[10px] border-border hover:bg-secondary/15 rounded-lg font-bold uppercase tracking-wider text-accent">
                            View Profile
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* 5. Custom Deletion Confirmation Dialog Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="bg-[#FFF8F0] dark:bg-[#1A120B] border border-border dark:border-white/5 rounded-3xl p-6 max-w-sm w-full space-y-6 shadow-2xl animate-scale-in text-center">
            
            <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-foreground">Confirm Deletion</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Are you absolutely sure you want to delete this appointment request? This action is permanent and cannot be undone.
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
                onClick={handleDelete}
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
