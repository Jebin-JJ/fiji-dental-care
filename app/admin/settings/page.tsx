"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Lock, 
  Bell, 
  Check, 
  AlertCircle,
  Eye,
  EyeOff,
  Settings
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'PROFILE' | 'SECURITY' | 'NOTIFICATIONS' | 'SITE'>('PROFILE');
  
  // Profile State
  const [profileName, setProfileName] = useState('Clinic Manager');
  const [profileEmail, setProfileEmail] = useState('admin@fijidentalcare.in');
  
  // Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  
  // Feedback states
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  
  const [securitySuccess, setSecuritySuccess] = useState<string | null>(null);
  const [securityError, setSecurityError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // Notification Preferences State (Local state mock)
  const [prefEmail, setPrefEmail] = useState(true);
  const [prefSMS, setPrefSMS] = useState(false);
  const [prefNewAppointment, setPrefNewAppointment] = useState(true);
  const [prefNewEnquiry, setPrefNewEnquiry] = useState(true);

  // Site Settings State
  const [siteClinicName, setSiteClinicName] = useState('');
  const [sitePhone, setSitePhone] = useState('');
  const [siteWhatsapp, setSiteWhatsapp] = useState('');
  const [siteEmail, setSiteEmail] = useState('');
  const [siteAddress, setSiteAddress] = useState('');
  const [siteApptBtnText, setSiteApptBtnText] = useState('');
  const [siteSettingsSuccess, setSiteSettingsSuccess] = useState<string | null>(null);
  const [siteSettingsError, setSiteSettingsError] = useState<string | null>(null);

  // Fetch site settings
  useEffect(() => {
    async function loadSiteSettings() {
      try {
        const res = await fetch('/api/admin/settings/site');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.settings) {
            setSiteClinicName(data.settings.clinicName);
            setSitePhone(data.settings.phone);
            setSiteWhatsapp(data.settings.whatsapp);
            setSiteEmail(data.settings.email);
            setSiteAddress(data.settings.address);
            setSiteApptBtnText(data.settings.appointmentBtnText);
          }
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadSiteSettings();
  }, []);

  const handleUpdateSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSiteSettingsSuccess(null);
    setSiteSettingsError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/settings/site', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clinicName: siteClinicName,
          phone: sitePhone,
          whatsapp: siteWhatsapp,
          email: siteEmail,
          address: siteAddress,
          appointmentBtnText: siteApptBtnText
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSiteSettingsSuccess('Global site settings updated successfully.');
      } else {
        setSiteSettingsError(result.error || 'Failed to update settings.');
      }
    } catch (err) {
      console.error(err);
      setSiteSettingsError('A connection error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch current user details initially
  useEffect(() => {
    // In a real environment, we fetch details from cookies/API.
    // Let's set defaults, and we also call the endpoint if we want, 
    // but default admin is defined.
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(null);
    setProfileError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: profileName, email: profileEmail })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setProfileSuccess(result.message || 'Profile details updated successfully.');
      } else {
        setProfileError(result.error || 'Failed to update profile details.');
      }
    } catch (err) {
      console.error(err);
      setProfileError('A connection error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecuritySuccess(null);
    setSecurityError(null);

    if (newPassword !== confirmPassword) {
      setSecurityError('New password and confirmation do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setSecurityError('New password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSecuritySuccess(result.message || 'Password changed successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setSecurityError(result.error || 'Failed to update password.');
      }
    } catch (err) {
      console.error(err);
      setSecurityError('A connection error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-12 select-none">
      
      {/* Page Header */}
      <div>
        <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase font-sans">CRM CONFIGURATION</span>
        <h1 className="text-3xl font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9] pt-1">Admin Settings</h1>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Navigation Links (3 cols) */}
        <div className="lg:col-span-3 bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 p-4 rounded-3xl border border-border dark:border-white/5 space-y-1.5 shadow-sm">
          <button
            onClick={() => setActiveTab('PROFILE')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'PROFILE' 
                ? 'bg-accent text-[#2D2118] font-bold' 
                : 'text-muted-foreground hover:bg-secondary/15'
            }`}
          >
            <User className="w-4.5 h-4.5" />
            <span>Profile Details</span>
          </button>

          <button
            onClick={() => setActiveTab('SECURITY')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'SECURITY' 
                ? 'bg-accent text-[#2D2118] font-bold' 
                : 'text-muted-foreground hover:bg-secondary/15'
            }`}
          >
            <Lock className="w-4.5 h-4.5" />
            <span>Password & Security</span>
          </button>

          <button
            onClick={() => setActiveTab('NOTIFICATIONS')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'NOTIFICATIONS' 
                ? 'bg-accent text-[#2D2118] font-bold' 
                : 'text-muted-foreground hover:bg-secondary/15'
            }`}
          >
            <Bell className="w-4.5 h-4.5" />
            <span>Notification Preferences</span>
          </button>

          <button
            onClick={() => setActiveTab('SITE')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'SITE' 
                ? 'bg-accent text-[#2D2118] font-bold' 
                : 'text-muted-foreground hover:bg-secondary/15'
            }`}
          >
            <Settings className="w-4.5 h-4.5" />
            <span>Site Settings</span>
          </button>
        </div>

        {/* Right Side: Tab Contents (9 cols) */}
        <div className="lg:col-span-9 bg-white/50 dark:bg-slate-900/40 p-6 sm:p-8 rounded-3xl border border-border dark:border-white/5 shadow-sm">
          
          {/* TAB 1: PROFILE DETAILS */}
          {activeTab === 'PROFILE' && (
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              
              <div className="border-b border-border/80 pb-3">
                <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9]">Admin Profile</h3>
                <p className="text-xs text-muted-foreground">Manage administrative user profile identification.</p>
              </div>

              {profileSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <Check className="w-4.5 h-4.5 shrink-0" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              {profileError && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{profileError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 text-xs">
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Admin Name</label>
                  <input 
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2 text-xs">
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Admin Email Address</label>
                  <input 
                    type="email"
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex justify-end">
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-xl text-xs uppercase tracking-wider font-bold px-6 py-4 cursor-pointer"
                >
                  {isLoading ? 'Saving Changes...' : 'Save Profile Details'}
                </Button>
              </div>

            </form>
          )}

          {/* TAB 2: SECURITY */}
          {activeTab === 'SECURITY' && (
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              
              <div className="border-b border-border/80 pb-3">
                <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9]">Change Password</h3>
                <p className="text-xs text-muted-foreground">Keep clinical portal access secure by rotating authorization codes.</p>
              </div>

              {securitySuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <Check className="w-4.5 h-4.5 shrink-0" />
                  <span>{securitySuccess}</span>
                </div>
              )}

              {securityError && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{securityError}</span>
                </div>
              )}

              <div className="space-y-5">
                
                {/* Current Password */}
                <div className="space-y-2 text-xs max-w-md">
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Current Password</label>
                  <div className="relative">
                    <input 
                      type={showCurrent ? 'text' : 'password'}
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full pl-4 pr-10 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="h-[1px] bg-border/60" />

                {/* New Password */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="space-y-2 text-xs">
                    <label className="font-bold text-foreground/80 uppercase tracking-wide">New Password</label>
                    <div className="relative">
                      <input 
                        type={showNew ? 'text' : 'password'}
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-4 pr-10 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <label className="font-bold text-foreground/80 uppercase tracking-wide">Confirm New Password</label>
                    <input 
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>

                </div>

              </div>

              <div className="pt-4 border-t border-border/60 flex justify-end">
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-xl text-xs uppercase tracking-wider font-bold px-6 py-4 cursor-pointer"
                >
                  {isLoading ? 'Updating...' : 'Change Security Password'}
                </Button>
              </div>

            </form>
          )}

          {/* TAB 3: NOTIFICATION PREFERENCES */}
          {activeTab === 'NOTIFICATIONS' && (
            <div className="space-y-6">
              
              <div className="border-b border-border/80 pb-3">
                <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9]">Notification Settings</h3>
                <p className="text-xs text-muted-foreground">Configure CRM transmission parameters for administrative notifications.</p>
              </div>

              <div className="space-y-6 text-xs text-foreground/90 font-medium">
                
                {/* Channel selection */}
                <div className="space-y-3.5">
                  <h4 className="font-black text-accent uppercase tracking-wider text-[10px]">Transmission Channels</h4>
                  
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={prefEmail}
                      onChange={(e) => setPrefEmail(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                    />
                    <div>
                      <p className="font-bold font-serif text-sm">Send Email Alerts</p>
                      <p className="text-[10px] text-muted-foreground">Forwards clinical booking alerts to admin@fijidentalcare.in.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={prefSMS}
                      onChange={(e) => setPrefSMS(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                    />
                    <div>
                      <p className="font-bold font-serif text-sm">Send SMS Text Alerts</p>
                      <p className="text-[10px] text-muted-foreground">Triggers instant carrier text broadcasts to MD registration phones.</p>
                    </div>
                  </label>
                </div>

                <div className="h-[1px] bg-border/60" />

                {/* Event triggers */}
                <div className="space-y-3.5">
                  <h4 className="font-black text-accent uppercase tracking-wider text-[10px]">Trigger Activities</h4>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={prefNewAppointment}
                      onChange={(e) => setPrefNewAppointment(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                    />
                    <div>
                      <p className="font-bold font-serif text-sm">New Booking Registered</p>
                      <p className="text-[10px] text-muted-foreground">Log alerts immediately when visitors register consultation requests.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={prefNewEnquiry}
                      onChange={(e) => setPrefNewEnquiry(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                    />
                    <div>
                      <p className="font-bold font-serif text-sm">New Enquiry Inbox Message</p>
                      <p className="text-[10px] text-muted-foreground">Log alerts on receiving generic contact requests or feedback.</p>
                    </div>
                  </label>
                </div>

              </div>

              <div className="pt-4 border-t border-border/60 flex justify-end">
                <Button 
                  onClick={() => alert('Preferences saved locally.')}
                  className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-xl text-xs uppercase tracking-wider font-bold px-6 py-4 cursor-pointer"
                >
                  Save Notification Preferences
                </Button>
              </div>

            </div>
          )}

          {/* TAB 4: SITE SETTINGS */}
          {activeTab === 'SITE' && (
            <form onSubmit={handleUpdateSiteSettings} className="space-y-6">
              
              <div className="border-b border-border/80 pb-3">
                <h3 className="text-lg font-bold font-serif text-[#4A3428] dark:text-[#E7D8C9]">Global Site Settings</h3>
                <p className="text-xs text-muted-foreground">Manage global information and configuration visible on the public site.</p>
              </div>

              {siteSettingsSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <Check className="w-4.5 h-4.5 shrink-0" />
                  <span>{siteSettingsSuccess}</span>
                </div>
              )}

              {siteSettingsError && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-3 font-semibold">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{siteSettingsError}</span>
                </div>
              )}

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Clinic Name</label>
                  <input 
                    type="text"
                    required
                    value={siteClinicName}
                    onChange={(e) => setSiteClinicName(e.target.value)}
                    className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-foreground/80 uppercase tracking-wide">Phone Number</label>
                    <input 
                      type="text"
                      required
                      value={sitePhone}
                      onChange={(e) => setSitePhone(e.target.value)}
                      className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-foreground/80 uppercase tracking-wide">WhatsApp Number</label>
                    <input 
                      type="text"
                      required
                      value={siteWhatsapp}
                      onChange={(e) => setSiteWhatsapp(e.target.value)}
                      className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Email Address</label>
                  <input 
                    type="email"
                    required
                    value={siteEmail}
                    onChange={(e) => setSiteEmail(e.target.value)}
                    className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                  />
                </div>

                <div>
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Clinic Address</label>
                  <textarea 
                    required
                    value={siteAddress}
                    onChange={(e) => setSiteAddress(e.target.value)}
                    className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm h-20"
                  />
                </div>

                <div>
                  <label className="font-bold text-foreground/80 uppercase tracking-wide">Appointment Button Text</label>
                  <input 
                    type="text"
                    required
                    value={siteApptBtnText}
                    onChange={(e) => setSiteApptBtnText(e.target.value)}
                    className="w-full mt-1.5 px-4 py-2.5 border border-border dark:border-white/5 bg-background/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex justify-end">
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="bg-[#4A3428] hover:bg-[#6B4F3F] text-white rounded-xl text-xs uppercase tracking-wider font-bold px-6 py-4 cursor-pointer"
                >
                  {isLoading ? 'Saving...' : 'Save Site Settings'}
                </Button>
              </div>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
