import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Phone,
  MessageSquare,
  Search,
  Filter,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Trash2,
  ExternalLink,
  ChevronRight,
  Shield,
  Sparkles,
  ArrowLeft,
  Volume2,
  Calendar,
  User,
  CheckSquare,
  Eye,
  SlidersHorizontal,
  Bell,
  Edit3,
  Save,
  X,
  Sun,
  Moon,
  ClipboardList,
  Plus,
} from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';
import { ClientMeetingsView, MeetingLog } from '../components/ClientMeetingsView';
import {
  CourtCalendarView,
  CalendarEventItem,
  CalendarEventStatus,
  CalendarEventType,
  getCalendarAlerts,
} from '../components/CourtCalendarView';

interface InquiryItem {
  id: string;
  createdAt: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  legalService?: string;
  preferredContactMethod?: string;
  briefDescription: string;
  aiSummary?: string;
  caseTitle?: string;
  urgency?: 'High' | 'Medium' | 'Normal';
  keyFacts?: string[];
  checklist?: string[];
  recommendedNextStep?: string;
  language?: string;
  source?: string;
  engine?: string;
  status: 'Pending Review' | 'Contacted' | 'Consultation Scheduled' | 'Resolved';
  chamberNotes?: string;
  recordingUrl?: string;
}

interface ParsedBooking {
  title?: string;
  start?: string;
  meetingUrl?: string;
  attendeeName?: string;
  attendeeEmail?: string;
}

interface ParsedTurn {
  speaker: 'receptionist' | 'client';
  label: string;
  text: string;
}

function parseTranscriptAndBooking(raw: string): {
  isDialogue: boolean;
  turns: ParsedTurn[];
  booking: ParsedBooking | null;
} {
  if (!raw) return { isDialogue: false, turns: [], booking: null };

  let booking: ParsedBooking | null = null;
  // Extract Cal.com booking JSON if present
  const bookingMatch = raw.match(/\{"status":"success","data":\{[\s\S]*?\}\}(?=\s*(?:Client:|Advocate|Chamber|$))/);
  if (bookingMatch) {
    try {
      const parsed = JSON.parse(bookingMatch[0]);
      const d = parsed?.data;
      if (d) {
        booking = {
          title: d.title,
          start: d.start,
          meetingUrl: d.meetingUrl || d.location,
          attendeeName: d.attendees?.[0]?.name || d.bookingFieldsResponses?.name,
          attendeeEmail: d.attendees?.[0]?.email || d.bookingFieldsResponses?.email,
        };
      }
    } catch {
      // ignore malformed JSON
    }
  }

  const speakerRegex = /(Advocate AI Receptionist|Chamber Reception Desk|Advocate AI|Client):/g;
  if (!speakerRegex.test(raw)) {
    return { isDialogue: false, turns: [], booking };
  }

  // Split by speaker labels
  const parts = raw.split(/(Advocate AI Receptionist:|Chamber Reception Desk:|Advocate AI:|Client:)/g);
  const turns: ParsedTurn[] = [];

  for (let i = 1; i < parts.length; i += 2) {
    const labelRaw = parts[i].replace(':', '').trim();
    const contentRaw = (parts[i + 1] || '').trim();

    if (!contentRaw || contentRaw === 'undefined') continue;
    // Skip raw tool JSON payloads
    if (contentRaw.startsWith('{"available_slots"') || contentRaw.startsWith('{"status":"success"')) {
      continue;
    }

    const isReceptionist =
      labelRaw === 'Advocate AI Receptionist' ||
      labelRaw === 'Chamber Reception Desk' ||
      labelRaw === 'Advocate AI';

    turns.push({
      speaker: isReceptionist ? 'receptionist' : 'client',
      label: isReceptionist ? 'Chamber Receptionist' : 'Client',
      text: contentRaw.replace(/\bundefined\b/g, '').trim(),
    });
  }

  return { isDialogue: true, turns, booking };
}

export const AdminPage: React.FC = () => {
  const { isLight, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'inbox' | 'tracker' | 'calendar'>('inbox');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [meetings, setMeetings] = useState<MeetingLog[]>([]);
  const [isLoadingMeetings, setIsLoadingMeetings] = useState(true);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>([]);
  const [isLoadingCalendar, setIsLoadingCalendar] = useState(true);
  const [isSyncingCalendar, setIsSyncingCalendar] = useState(false);
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);
  const [isSavingCalendar, setIsSavingCalendar] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [calendarForm, setCalendarForm] = useState<{
    title: string;
    eventType: CalendarEventType;
    date: string;
    time: string;
    courtOrVenue: string;
    caseNumber: string;
    clientName: string;
    priority: 'Critical' | 'High' | 'Normal';
    reminderDaysBefore: number;
    notes: string;
  }>({
    title: '',
    eventType: 'Court Hearing',
    date: new Date().toISOString().slice(0, 10),
    time: '10:30',
    courtOrVenue: '',
    caseNumber: '',
    clientName: '',
    priority: 'High',
    reminderDaysBefore: 1,
    notes: '',
  });
  const [meetingModalOpen, setMeetingModalOpen] = useState(false);
  const [isSavingMeeting, setIsSavingMeeting] = useState(false);
  const [meetingError, setMeetingError] = useState<string | null>(null);
  const [meetingForm, setMeetingForm] = useState<{
    inquiryId: string | null;
    clientName: string;
    clientPhone: string;
    matterTitle: string;
    meetingDate: string;
    meetingMode: MeetingLog['meetingMode'];
    discussionSummary: string;
    documentsReviewed: string;
    nextAction: string;
    nextFollowUpDate: string;
    clientStatus: MeetingLog['clientStatus'];
  }>({
    inquiryId: null,
    clientName: '',
    clientPhone: '',
    matterTitle: '',
    meetingDate: new Date().toISOString().slice(0, 16),
    meetingMode: 'In-Person Chamber',
    discussionSummary: '',
    documentsReviewed: '',
    nextAction: '',
    nextFollowUpDate: '',
    clientStatus: 'Active Matter',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [activeInquiry, setActiveInquiry] = useState<InquiryItem | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<string | null>(null);
  const [isReanalyzingId, setIsReanalyzingId] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>('');
  const [newArrivalToast, setNewArrivalToast] = useState<{ id: string; name: string; source: string; title: string } | null>(null);
  const [editingInquiry, setEditingInquiry] = useState<{
    id: string;
    caseTitle: string;
    briefDescription: string;
    aiSummary: string;
  } | null>(null);

  const prevCountRef = useRef<number | null>(null);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (data.success && Array.isArray(data.inquiries)) {
        // Detect newly arrived inquiries
        if (prevCountRef.current !== null && data.inquiries.length > prevCountRef.current) {
          const newest = data.inquiries[0];
          setNewArrivalToast({
            id: newest.id,
            name: newest.fullName || 'Voice Caller',
            source: newest.source || 'AI Voice Helpline',
            title: newest.caseTitle || newest.legalService || 'New Legal Inquiry',
          });
          setTimeout(() => setNewArrivalToast(null), 7000);
        }
        prevCountRef.current = data.inquiries.length;
        setInquiries(data.inquiries);
        setLastRefreshedAt(new Date().toLocaleTimeString());
      }
    } catch (err) {
      console.error('Error fetching inquiries:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMeetings = async () => {
    try {
      const res = await fetch('/api/meetings');
      const data = await res.json();
      if (data.success && Array.isArray(data.meetings)) {
        setMeetings(data.meetings);
      }
    } catch (err) {
      console.error('Error fetching meetings:', err);
    } finally {
      setIsLoadingMeetings(false);
    }
  };

  const fetchCalendar = async () => {
    try {
      const res = await fetch('/api/calendar');
      const data = await res.json();
      if (data.success && Array.isArray(data.events)) {
        setCalendarEvents(data.events);
      }
    } catch (err) {
      console.error('Error fetching calendar events:', err);
    } finally {
      setIsLoadingCalendar(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
    fetchMeetings();
    fetchCalendar();
  }, []);

  const openNewCalendarModal = (prefillDate?: string) => {
    setCalendarError(null);
    setCalendarForm({
      title: '',
      eventType: 'Court Hearing',
      date: prefillDate || new Date().toISOString().slice(0, 10),
      time: '10:30',
      courtOrVenue: '',
      caseNumber: '',
      clientName: '',
      priority: 'High',
      reminderDaysBefore: 1,
      notes: '',
    });
    setCalendarModalOpen(true);
  };

  const handleSaveCalendarEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalendarError(null);
    if (!calendarForm.title.trim() || calendarForm.title.trim().length < 2) {
      setCalendarError('Please enter a hearing or deadline title.');
      return;
    }
    if (!calendarForm.date) {
      setCalendarError('Please select a date.');
      return;
    }
    setIsSavingCalendar(true);
    try {
      const res = await fetch('/api/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(calendarForm),
      });
      const data = await res.json();
      if (res.ok && data.success && data.event) {
        setCalendarEvents((prev) => [data.event, ...prev]);
        setCalendarModalOpen(false);
        setActiveTab('calendar');
      } else {
        setCalendarError(data.error || 'Failed to save calendar event.');
      }
    } catch {
      setCalendarError('Network error while saving calendar event.');
    } finally {
      setIsSavingCalendar(false);
    }
  };

  const handleUpdateCalendarStatus = async (id: string, status: CalendarEventStatus) => {
    try {
      const res = await fetch(`/api/calendar/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setCalendarEvents((prev) => prev.map((ev) => (ev.id === id ? { ...ev, status } : ev)));
      }
    } catch (err) {
      console.error('Failed to update calendar status:', err);
    }
  };

  const handleDeleteCalendarEvent = async (id: string) => {
    if (!confirm('Delete this court hearing or deadline from the calendar?')) return;
    try {
      const res = await fetch(`/api/calendar/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCalendarEvents((prev) => prev.filter((ev) => ev.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete calendar event:', err);
    }
  };

  const handleSyncCalendarBookings = async () => {
    setIsSyncingCalendar(true);
    try {
      const res = await fetch('/api/calendar/sync', { method: 'POST' });
      const data = await res.json();
      if (data.success && Array.isArray(data.events)) {
        setCalendarEvents(data.events);
      }
    } catch (err) {
      console.error('Failed to sync consultations to calendar:', err);
    } finally {
      setIsSyncingCalendar(false);
    }
  };

  const openNewMeetingModal = (prefill?: Partial<MeetingLog>) => {
    setMeetingError(null);
    setMeetingForm({
      inquiryId: prefill?.inquiryId || null,
      clientName: prefill?.clientName || '',
      clientPhone: prefill?.clientPhone || '',
      matterTitle: prefill?.matterTitle || '',
      meetingDate: new Date().toISOString().slice(0, 16),
      meetingMode: prefill?.meetingMode || 'In-Person Chamber',
      discussionSummary: '',
      documentsReviewed: '',
      nextAction: '',
      nextFollowUpDate: '',
      clientStatus: prefill?.clientStatus || 'Active Matter',
    });
    setMeetingModalOpen(true);
  };

  const handleSaveMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    setMeetingError(null);
    if (!meetingForm.clientName.trim() || meetingForm.clientName.trim().length < 2) {
      setMeetingError('Please enter the client name.');
      return;
    }
    if (!meetingForm.discussionSummary.trim() || meetingForm.discussionSummary.trim().length < 3) {
      setMeetingError('Please record what happened in the meeting.');
      return;
    }

    setIsSavingMeeting(true);
    try {
      const res = await fetch('/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(meetingForm),
      });
      const data = await res.json();
      if (res.ok && data.success && data.meeting) {
        setMeetings((prev) => [data.meeting, ...prev]);
        setMeetingModalOpen(false);
        setActiveTab('tracker');
      } else {
        setMeetingError(data.error || 'Failed to save meeting log.');
      }
    } catch {
      setMeetingError('Network error while saving meeting log.');
    } finally {
      setIsSavingMeeting(false);
    }
  };

  const handleDeleteMeeting = async (id: string) => {
    if (!confirm('Delete this meeting log from client records?')) return;
    try {
      const res = await fetch(`/api/meetings/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMeetings((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete meeting log:', err);
    }
  };

  const handleUpdateMeetingStatus = async (id: string, status: MeetingLog['clientStatus']) => {
    try {
      const res = await fetch(`/api/meetings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientStatus: status }),
      });
      const data = await res.json();
      if (data.success) {
        setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, clientStatus: status } : m)));
      }
    } catch (err) {
      console.error('Failed to update meeting status:', err);
    }
  };

  // Fast live polling: checks every 3.5 seconds
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchInquiries, 3500);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setIsUpdatingStatus(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
        );
        if (activeInquiry?.id === id) {
          setActiveInquiry((prev) => (prev ? { ...prev, status: newStatus as any } : null));
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setIsUpdatingStatus(null);
    }
  };

  const handleSaveNotes = async (id: string, notes: string) => {
    try {
      await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chamberNotes: notes }),
      });
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, chamberNotes: notes } : item))
      );
    } catch (err) {
      console.error('Failed to save notes:', err);
    }
  };

  const handleReanalyzeInquiry = async (id: string) => {
    setIsReanalyzingId(id);
    try {
      const res = await fetch(`/api/inquiries/${id}/reanalyze`, { method: 'POST' });
      const data = await res.json();
      if (data.success && data.inquiry) {
        setInquiries((prev) => prev.map((item) => (item.id === id ? data.inquiry : item)));
        if (activeInquiry?.id === id) {
          setActiveInquiry(data.inquiry);
        }
      }
    } catch (err) {
      console.error('Failed to re-analyze inquiry:', err);
    } finally {
      setIsReanalyzingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this inquiry from records?')) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
        if (activeInquiry?.id === id) setActiveInquiry(null);
      }
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingInquiry) return;
    try {
      const res = await fetch(`/api/inquiries/${editingInquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseTitle: editingInquiry.caseTitle,
          briefDescription: editingInquiry.briefDescription,
          aiSummary: editingInquiry.aiSummary,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === editingInquiry.id
              ? {
                  ...item,
                  caseTitle: editingInquiry.caseTitle,
                  briefDescription: editingInquiry.briefDescription,
                  aiSummary: editingInquiry.aiSummary,
                }
              : item
          )
        );
        if (activeInquiry?.id === editingInquiry.id) {
          setActiveInquiry((prev) =>
            prev
              ? {
                  ...prev,
                  caseTitle: editingInquiry.caseTitle,
                  briefDescription: editingInquiry.briefDescription,
                  aiSummary: editingInquiry.aiSummary,
                }
              : null
          );
        }
        setEditingInquiry(null);
      }
    } catch (err) {
      console.error('Failed to save edited inquiry details:', err);
    }
  };

  // Filtered list
  const filteredInquiries = inquiries.filter((item) => {
    const matchesSearch =
      (item.fullName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.phoneNumber || '').includes(searchQuery) ||
      (item.briefDescription || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.caseTitle || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.id || '').toLowerCase().includes(searchQuery.toLowerCase());

    const isVoice =
      item.source?.includes('Voice') ||
      item.source?.includes('IVR') ||
      item.source?.includes('Retell');
    const matchesSource =
      selectedSource === 'all'
        ? true
        : selectedSource === 'voice'
        ? isVoice
        : !isVoice;

    const matchesUrgency =
      selectedUrgency === 'all' ? true : (item.urgency || 'Normal').toLowerCase() === selectedUrgency.toLowerCase();

    const matchesStatus =
      selectedStatus === 'all' ? true : (item.status || 'Pending Review') === selectedStatus;

    const matchesLanguage =
      selectedLanguage === 'all'
        ? true
        : (item.language || '').toLowerCase().includes(selectedLanguage.toLowerCase());

    return matchesSearch && matchesSource && matchesUrgency && matchesStatus && matchesLanguage;
  });

  // Metrics
  const totalCount = inquiries.length;
  const voiceCallCount = inquiries.filter(
    (i) => i.source?.includes('Voice') || i.source?.includes('IVR') || i.source?.includes('Retell')
  ).length;
  const urgentCount = inquiries.filter((i) => i.urgency === 'High').length;
  const pendingCount = inquiries.filter((i) => !i.status || i.status === 'Pending Review').length;

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        isLight ? 'bg-[#F8FAFC] text-slate-900' : 'bg-slate-950 text-slate-100'
      }`}
    >
      {/* Top Chamber Navigation */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b px-4 sm:px-8 py-3.5 transition-colors duration-300 ${
          isLight
            ? 'bg-white/95 border-slate-200 shadow-xs'
            : 'bg-[#0A192F]/95 border-amber-600/30 shadow-lg'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-sm ${
                isLight ? 'bg-[#0A192F] text-amber-400' : 'bg-amber-400 text-slate-950'
              }`}
            >
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className={`text-base font-serif font-bold tracking-tight ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                  Adv. Neelam Kardile · Matter &amp; Inquiry Registry
                </h1>
                <span
                  className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded border font-semibold ${
                    isLight
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-amber-400/10 text-amber-300 border-amber-400/20'
                  }`}
                >
                  Advocate Desk
                </span>
              </div>
              <p className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                Vishrantwadi, Pune · Confidential Client Dossiers &amp; Consultation Records
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Live Feed Toggle */}
            <div
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-600'
                  : 'bg-slate-900 border-slate-800 text-slate-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  autoRefresh ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                }`}
              ></span>
              <span className="text-[11px]">
                {autoRefresh ? `Live Sync (${lastRefreshedAt || 'active'})` : 'Auto-sync paused'}
              </span>
              <button
                type="button"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`text-[10px] underline ml-1 cursor-pointer ${
                  isLight ? 'text-amber-700 hover:text-amber-900' : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                {autoRefresh ? 'Pause' : 'Resume'}
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-amber-400 hover:text-amber-300'
              }`}
              aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Manual Refresh */}
            <button
              onClick={fetchInquiries}
              disabled={isLoading}
              className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs border cursor-pointer ${
                isLight
                  ? 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="Refresh inquiries"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            {/* Back to Site */}
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition-colors flex items-center gap-1 shadow-xs ${
                isLight
                  ? 'bg-[#0A192F] hover:bg-[#112240] text-white'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Office Website</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Dashboard View Switcher */}
        <div
          className={`inline-flex p-1 rounded-xl border ${
            isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'inbox'
                ? isLight
                  ? 'bg-white text-[#0A192F] shadow-xs'
                  : 'bg-amber-400 text-slate-950'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Inquiry Registry</span>
            <span className="font-mono text-[10px] opacity-75">({inquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'tracker'
                ? isLight
                  ? 'bg-white text-[#0A192F] shadow-xs'
                  : 'bg-amber-400 text-slate-950'
                : isLight
                ? 'text-slate-600 hover:text-slate-900'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Client &amp; Consultation Register</span>
            <span className="font-mono text-[10px] opacity-75">({meetings.length})</span>
          </button>

          {(() => {
            const alerts = getCalendarAlerts(calendarEvents);
            const alertCount = alerts.missed.length + alerts.approaching.length;
            return (
              <button
                type="button"
                onClick={() => setActiveTab('calendar')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'calendar'
                    ? isLight
                      ? 'bg-white text-[#0A192F] shadow-xs'
                      : 'bg-amber-400 text-slate-950'
                    : isLight
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Hearings &amp; Deadlines</span>
                <span className="font-mono text-[10px] opacity-75">({calendarEvents.length})</span>
                {alertCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-mono leading-none">
                    {alertCount}
                  </span>
                )}
              </button>
            );
          })()}
        </div>

        {activeTab === 'calendar' ? (
          <CourtCalendarView
            events={calendarEvents}
            isLoading={isLoadingCalendar}
            isSyncing={isSyncingCalendar}
            onSyncBookings={handleSyncCalendarBookings}
            onOpenNewEvent={openNewCalendarModal}
            onUpdateStatus={handleUpdateCalendarStatus}
            onDeleteEvent={handleDeleteCalendarEvent}
          />
        ) : activeTab === 'tracker' ? (
          <ClientMeetingsView
            meetings={meetings}
            isLoading={isLoadingMeetings}
            onOpenNewMeeting={openNewMeetingModal}
            onDeleteMeeting={handleDeleteMeeting}
            onUpdateMeetingStatus={handleUpdateMeetingStatus}
          />
        ) : (
          <>
        {/* Real-time New Arrival Toast Banner */}
        {newArrivalToast && (
          <div
            className={`p-3.5 rounded-xl border shadow-lg flex items-center justify-between gap-3 ${
              isLight
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-gradient-to-r from-emerald-950 to-slate-900 border-emerald-500/50 text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  isLight ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                <Bell className="w-4 h-4 animate-bounce" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${isLight ? 'text-emerald-950' : 'text-white'}`}>
                    New Incoming Inquiry:
                  </span>
                  <span className={`text-xs font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
                    {newArrivalToast.name}
                  </span>
                  <span
                    className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded ${
                      isLight ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {newArrivalToast.source}
                  </span>
                </div>
                <p className={`text-xs truncate max-w-md ${isLight ? 'text-emerald-800' : 'text-slate-300'}`}>
                  {newArrivalToast.title}
                </p>
              </div>
            </div>

            <button
              onClick={() => setNewArrivalToast(null)}
              className={`text-xs px-2.5 py-1 rounded cursor-pointer ${
                isLight
                  ? 'bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div
            className={`p-4 rounded-xl border shadow-xs ${
              isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
            }`}
          >
            <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              <span className="text-xs font-medium">Total Dossiers</span>
              <FileText className={`w-4 h-4 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
            </div>
            <div className={`text-2xl font-bold font-mono ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>{totalCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">All intake channels</div>
          </div>

          <div
            className={`p-4 rounded-xl border shadow-xs ${
              isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
            }`}
          >
            <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
              <span className="text-xs font-medium">Voice Desk Submissions</span>
              <Phone className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
            </div>
            <div className={`text-2xl font-bold font-mono ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>{voiceCallCount}</div>
            <div className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>English / Hindi / Marathi</div>
          </div>

          <div
            className={`p-4 rounded-xl border shadow-xs ${
              isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
            }`}
          >
            <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-rose-700' : 'text-red-400'}`}>
              <span className="text-xs font-medium">Priority Matters</span>
              <AlertTriangle className={`w-4 h-4 ${isLight ? 'text-rose-600' : 'text-red-400'}`} />
            </div>
            <div className={`text-2xl font-bold font-mono ${isLight ? 'text-rose-700' : 'text-red-400'}`}>{urgentCount}</div>
            <div className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Immediate attention required</div>
          </div>

          <div
            className={`p-4 rounded-xl border shadow-xs ${
              isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
            }`}
          >
            <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>
              <span className="text-xs font-medium">Pending Review</span>
              <Clock className={`w-4 h-4 ${isLight ? 'text-blue-600' : 'text-blue-400'}`} />
            </div>
            <div className={`text-2xl font-bold font-mono ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>{pendingCount}</div>
            <div className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Awaiting office response</div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div
          className={`p-4 rounded-xl border space-y-3 shadow-xs ${
            isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by client name, mobile, reference ID, legal issue keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full border rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-hidden ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-600'
                    : 'bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:border-amber-400'
                }`}
              />
            </div>

            {/* Source Filter */}
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                  : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
              }`}
            >
              <option value="all">Channel: All Inquiries</option>
              <option value="voice">Voice Intake Calls Only</option>
              <option value="web">Web Forms Only</option>
            </select>

            {/* Language Filter */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                  : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
              }`}
            >
              <option value="all">Language: All</option>
              <option value="marathi">मराठी (Marathi)</option>
              <option value="hindi">हिन्दी (Hindi)</option>
              <option value="english">English</option>
            </select>

            {/* Urgency Filter */}
            <select
              value={selectedUrgency}
              onChange={(e) => setSelectedUrgency(e.target.value)}
              className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                  : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
              }`}
            >
              <option value="all">Urgency: All</option>
              <option value="high">High Urgency</option>
              <option value="medium">Medium Urgency</option>
              <option value="normal">Normal</option>
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                  : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
              }`}
            >
              <option value="all">Status: All</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Contacted">Contacted</option>
              <option value="Consultation Scheduled">Consultation Scheduled</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Inquiries Content (List on left, Detail Drawer on right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List Column */}
          <div className="lg:col-span-7 space-y-3">
            <div className={`flex items-center justify-between text-xs px-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              <span>Showing {filteredInquiries.length} inquiries</span>
              {filteredInquiries.length === 0 && !isLoading && (
                <span className={isLight ? 'text-amber-700 font-medium' : 'text-amber-400'}>No records match current filters</span>
              )}
            </div>

            {isLoading ? (
              <div className="p-12 text-center text-slate-500 space-y-2">
                <RefreshCw className={`w-6 h-6 animate-spin mx-auto ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                <p className="text-xs">Loading office inquiries...</p>
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div
                className={`p-12 rounded-xl border text-center space-y-2 ${
                  isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <FileText className={`w-8 h-8 mx-auto ${isLight ? 'text-slate-300' : 'text-slate-600'}`} />
                <h4 className={`text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>No inquiries found</h4>
                <p className={`text-xs max-w-sm mx-auto ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  When a client submits the web contact form or calls the multilingual voice helpline, their details and case brief will appear here immediately.
                </p>
              </div>
            ) : (
              filteredInquiries.map((item) => {
                const isVoice =
      item.source?.includes('Voice') ||
      item.source?.includes('IVR') ||
      item.source?.includes('Retell');
                const isSelected = activeInquiry?.id === item.id;

                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveInquiry(item)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? isLight
                          ? 'bg-white border-amber-600 shadow-md ring-1 ring-amber-600/30'
                          : 'bg-slate-900 border-amber-400 shadow-md ring-1 ring-amber-400/40'
                        : isLight
                        ? 'bg-white hover:bg-slate-50/70 border-slate-200 hover:border-slate-300 shadow-xs'
                        : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Channel Badge */}
                        <span
                          className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold flex items-center gap-1 border ${
                            isVoice
                              ? isLight
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                              : isLight
                              ? 'bg-slate-100 text-slate-700 border-slate-200'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {isVoice ? <Phone className="w-2.5 h-2.5" /> : <FileText className="w-2.5 h-2.5" />}
                          <span>{isVoice ? 'Voice Desk' : 'Online Form'}</span>
                        </span>

                        {/* Language Badge */}
                        {item.language && (
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                              isLight
                                ? 'bg-slate-50 text-slate-600 border-slate-200'
                                : 'bg-slate-800 text-slate-300 border-slate-700'
                            }`}
                          >
                            {item.language === 'Marathi'
                              ? 'मराठी'
                              : item.language === 'Hindi'
                              ? 'हिन्दी'
                              : 'English'}
                          </span>
                        )}

                        {/* Urgency Badge */}
                        {item.urgency && (
                          <span
                            className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded font-semibold border ${
                              item.urgency === 'High'
                                ? isLight
                                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                                  : 'bg-red-500/20 text-red-300 border-red-500/30'
                                : isLight
                                ? 'bg-slate-50 text-slate-500 border-slate-200'
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                          >
                            {item.urgency}
                          </span>
                        )}
                      </div>

                      {/* Timestamp */}
                      <span className="text-[11px] text-slate-500 font-mono shrink-0">
                        {new Date(item.createdAt).toLocaleDateString()} ·{' '}
                        {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {/* Client Name & Phone */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <h4 className={`text-sm font-semibold tracking-tight ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                          {item.fullName || 'Voice Caller'}
                        </h4>
                        <span className={`text-xs font-mono font-medium ${isLight ? 'text-amber-700' : 'text-amber-300/90'}`}>
                          {item.phoneNumber}
                        </span>
                      </div>

                      {/* Status Tag */}
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          item.status === 'Resolved'
                            ? isLight
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-emerald-500/15 text-emerald-400'
                            : item.status === 'Contacted' || item.status === 'Consultation Scheduled'
                            ? isLight
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-blue-500/15 text-blue-300'
                            : isLight
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {item.status || 'Pending Review'}
                      </span>
                    </div>

                    {/* Matter / Title */}
                    <p className={`text-xs font-medium truncate ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                      {item.caseTitle || item.legalService || 'General Consultation Matter'}
                    </p>

                    {/* Brief description snippet */}
                    <p className={`text-xs line-clamp-2 mt-1 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      "{item.aiSummary || item.briefDescription}"
                    </p>

                    {/* Quick Action Strip */}
                    <div
                      className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs ${
                        isLight ? 'border-slate-100' : 'border-slate-800'
                      }`}
                    >
                      <span className="text-[11px] font-mono text-slate-500">ID: {item.id}</span>

                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={`tel:${item.phoneNumber}`}
                          className={`px-2 py-1 rounded text-[11px] flex items-center gap-1 transition-colors ${
                            isLight
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                          }`}
                          title="Call client"
                        >
                          <Phone className={`w-3 h-3 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                          <span>Call</span>
                        </a>

                        <a
                          href={`https://wa.me/${item.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Namaste ${item.fullName}, this is Adv. Neelam Kardile's office in Vishrantwadi, Pune regarding your legal inquiry (Ref: ${item.id}). We are reviewing your matter.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-2 py-1 rounded text-[11px] flex items-center gap-1 transition-colors border ${
                            isLight
                              ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                              : 'bg-emerald-900/40 hover:bg-emerald-800/60 text-emerald-300 border-emerald-700/40'
                          }`}
                          title="WhatsApp client"
                        >
                          <MessageSquare className={`w-3 h-3 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => setActiveInquiry(item)}
                          className={`px-2 py-1 rounded text-[11px] flex items-center gap-0.5 cursor-pointer ${
                            isLight
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                          }`}
                        >
                          <span>Inspect</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Detail Column (Selected Inquiry) */}
          <div className="lg:col-span-5 sticky top-20">
            {activeInquiry ? (
              <div
                className={`rounded-2xl border p-5 space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto ${
                  isLight
                    ? 'bg-white border-slate-200 shadow-lg shadow-slate-200/60'
                    : 'bg-slate-900 border-slate-800 shadow-xl'
                }`}
              >
                {/* Header */}
                <div className={`flex items-start justify-between pb-3 border-b ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
                  <div>
                    <span className={`text-[10px] uppercase font-mono tracking-wider block mb-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                      Dossier Reference: {activeInquiry.id}
                    </span>
                    <h3 className={`text-base font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                      {activeInquiry.caseTitle || activeInquiry.legalService || 'Client Matter'}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                      Date Recorded: {new Date(activeInquiry.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleReanalyzeInquiry(activeInquiry.id)}
                      disabled={isReanalyzingId === activeInquiry.id}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isLight
                          ? 'text-slate-400 hover:text-amber-700 hover:bg-slate-100'
                          : 'text-slate-400 hover:text-amber-400 hover:bg-slate-800'
                      }`}
                      title="Extract client details & re-analyze with AI"
                    >
                      <Sparkles className={`w-4 h-4 ${isReanalyzingId === activeInquiry.id ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() =>
                        setEditingInquiry({
                          id: activeInquiry.id,
                          caseTitle: activeInquiry.caseTitle || activeInquiry.legalService || '',
                          briefDescription: activeInquiry.briefDescription || '',
                          aiSummary: activeInquiry.aiSummary || '',
                        })
                      }
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isLight
                          ? 'text-slate-400 hover:text-amber-700 hover:bg-slate-100'
                          : 'text-slate-400 hover:text-amber-400 hover:bg-slate-800'
                      }`}
                      title="Edit matter details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(activeInquiry.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isLight
                          ? 'text-slate-400 hover:text-rose-600 hover:bg-slate-100'
                          : 'text-slate-500 hover:text-red-400 hover:bg-slate-800'
                      }`}
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Client Profile Box */}
                <div
                  className={`p-3.5 rounded-xl border space-y-2 text-xs ${
                    isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Client Name:</span>
                    <span className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>{activeInquiry.fullName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Phone Number:</span>
                    <a
                      href={`tel:${activeInquiry.phoneNumber}`}
                      className={`font-mono hover:underline font-semibold ${isLight ? 'text-amber-700' : 'text-amber-400'}`}
                    >
                      {activeInquiry.phoneNumber}
                    </a>
                  </div>
                  {activeInquiry.email && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Email:</span>
                      <a href={`mailto:${activeInquiry.email}`} className={`hover:underline ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                        {activeInquiry.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Intake Channel:</span>
                    <span className={isLight ? 'text-slate-800 font-medium' : 'text-slate-200'}>
                      {activeInquiry.source || 'Website Contact Form'}
                      {activeInquiry.language ? ` (${activeInquiry.language})` : ''}
                    </span>
                  </div>
                  {activeInquiry.urgency && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Urgency Level:</span>
                      <span
                        className={`font-semibold ${
                          activeInquiry.urgency === 'High'
                            ? isLight
                              ? 'text-rose-700'
                              : 'text-red-400'
                            : isLight
                            ? 'text-slate-800'
                            : 'text-slate-200'
                        }`}
                      >
                        {activeInquiry.urgency}
                      </span>
                    </div>
                  )}
                </div>

                {/* Status Updater */}
                <div className="space-y-1.5 text-xs">
                  <label className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Matter Status
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'Pending Review',
                      'Contacted',
                      'Consultation Scheduled',
                      'Resolved',
                    ].map((statusOption) => (
                      <button
                        key={statusOption}
                        type="button"
                        onClick={() => handleUpdateStatus(activeInquiry.id, statusOption)}
                        disabled={isUpdatingStatus === activeInquiry.id}
                        className={`py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          activeInquiry.status === statusOption
                            ? isLight
                              ? 'bg-[#0A192F] text-white font-semibold shadow-xs'
                              : 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                            : isLight
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {statusOption}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Legal Summary (if present) */}
                {activeInquiry.aiSummary && (
                  <div
                    className={`p-3.5 rounded-xl border space-y-1.5 text-xs ${
                      isLight ? 'bg-amber-50 border-amber-200' : 'bg-amber-500/10 border-amber-500/20'
                    }`}
                  >
                    <span className={`font-semibold flex items-center gap-1.5 text-[11px] uppercase tracking-wider ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Executive Case Summary</span>
                    </span>
                    <p className={`leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>{activeInquiry.aiSummary}</p>
                  </div>
                )}

                {/* Booked Online Appointment Card (if Cal.com booking detected) */}
                {(() => {
                  const parsed = parseTranscriptAndBooking(activeInquiry.briefDescription);
                  if (!parsed.booking) return null;
                  return (
                    <div
                      className={`p-3.5 rounded-xl border space-y-2 text-xs ${
                        isLight
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold flex items-center gap-1.5 text-[11px] uppercase tracking-wider ${
                            isLight ? 'text-emerald-800' : 'text-emerald-300'
                          }`}
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Scheduled Consultation</span>
                        </span>
                        {parsed.booking.meetingUrl && (
                          <a
                            href={parsed.booking.meetingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-colors"
                          >
                            <span>Join Google Meet</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      {parsed.booking.title && (
                        <p className="font-semibold">{parsed.booking.title}</p>
                      )}
                      <div className={`text-[11px] space-y-0.5 ${isLight ? 'text-emerald-800' : 'text-emerald-200/90'}`}>
                        {parsed.booking.start && (
                          <p>
                            Time:{' '}
                            <span className="font-mono font-medium">
                              {new Date(parsed.booking.start).toLocaleString('en-IN', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              })}
                            </span>
                          </p>
                        )}
                        {parsed.booking.attendeeName && (
                          <p>
                            Attendee: <span className="font-medium">{parsed.booking.attendeeName}</span>
                            {parsed.booking.attendeeEmail ? ` (${parsed.booking.attendeeEmail})` : ''}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Formal Consultation Record / Client Statement */}
                <div className="space-y-1.5 text-xs">
                  <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Recorded Consultation Transcript / Client Statement
                  </span>
                  {(() => {
                    const parsed = parseTranscriptAndBooking(activeInquiry.briefDescription);
                    if (!parsed.isDialogue || parsed.turns.length === 0) {
                      return (
                        <div
                          className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                            isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'
                          }`}
                        >
                          {activeInquiry.briefDescription}
                        </div>
                      );
                    }

                    return (
                      <div
                        className={`rounded-xl border divide-y max-h-72 overflow-y-auto ${
                          isLight
                            ? 'bg-slate-50/70 border-slate-200 divide-slate-200/80'
                            : 'bg-slate-950 border-slate-800 divide-slate-800/80'
                        }`}
                      >
                        {parsed.turns.map((turn, idx) => (
                          <div key={idx} className="px-3.5 py-2.5 text-xs leading-relaxed">
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider font-semibold block mb-0.5 ${
                                turn.speaker === 'receptionist'
                                  ? isLight
                                    ? 'text-amber-800'
                                    : 'text-amber-400'
                                  : isLight
                                  ? 'text-[#0A192F]'
                                  : 'text-slate-200'
                              }`}
                            >
                              {turn.speaker === 'receptionist' ? 'Office Reception' : 'Client'}
                            </span>
                            <p className={isLight ? 'text-slate-700' : 'text-slate-300'}>{turn.text}</p>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                {/* Key Facts */}
                {activeInquiry.keyFacts && activeInquiry.keyFacts.length > 0 && (
                  <div className="space-y-1 text-xs">
                    <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Material Facts Identified
                    </span>
                    <ul
                      className={`space-y-1 text-[11px] p-2.5 rounded-lg border ${
                        isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      {activeInquiry.keyFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className={`shrink-0 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>•</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Document Checklist */}
                {activeInquiry.checklist && activeInquiry.checklist.length > 0 && (
                  <div className="space-y-1 text-xs">
                    <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Statutory &amp; Supporting Documents Required
                    </span>
                    <ul
                      className={`space-y-1 text-[11px] p-2.5 rounded-lg border ${
                        isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      {activeInquiry.checklist.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className={`w-3 h-3 shrink-0 mt-0.5 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Chamber Recommended Action */}
                {activeInquiry.recommendedNextStep && (
                  <div
                    className={`p-3 rounded-lg border text-xs ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <span className={`text-[11px] uppercase tracking-wider font-semibold block mb-0.5 ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
                      Recommended Course of Action
                    </span>
                    <p className={isLight ? 'text-slate-700' : 'text-slate-300'}>{activeInquiry.recommendedNextStep}</p>
                  </div>
                )}

                {/* Chamber Internal Notes */}
                <div className="space-y-1 text-xs">
                  <label className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Advocate’s Confidential Notes
                  </label>
                  <textarea
                    key={activeInquiry.id}
                    rows={2}
                    defaultValue={activeInquiry.chamberNotes || ''}
                    onBlur={(e) => handleSaveNotes(activeInquiry.id, e.target.value)}
                    placeholder="Record confidential observations on title scrutiny, court dates, fee terms, or documents received..."
                    className={`w-full border rounded-lg p-2.5 text-xs focus:outline-hidden ${
                      isLight
                        ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-600'
                        : 'bg-slate-950 border-slate-800 text-white placeholder-slate-600 focus:border-amber-400'
                    }`}
                  />
                  <span className="text-[10px] text-slate-500 block">
                    Automatically saved upon focus exit.
                  </span>
                </div>

                {/* Direct Connect & Meeting Log Buttons */}
                <div className="pt-2 space-y-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openNewMeetingModal({
                        inquiryId: activeInquiry.id,
                        clientName: activeInquiry.fullName,
                        clientPhone: activeInquiry.phoneNumber,
                        matterTitle: activeInquiry.caseTitle || activeInquiry.legalService || '',
                      })
                    }
                    className={`w-full py-2.5 px-3 rounded-lg font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                      isLight
                        ? 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-900'
                        : 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Record Consultation / Add to Client Register</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${activeInquiry.phoneNumber}`}
                      className={`py-2.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors ${
                        isLight
                          ? 'bg-[#0A192F] hover:bg-[#112240] text-white'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Telephone Client</span>
                    </a>

                    <a
                      href={`https://wa.me/${activeInquiry.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Namaste ${activeInquiry.fullName}, this is Advocate Neelam Kardile's office in Vishrantwadi, Pune regarding your legal inquiry (Ref: ${activeInquiry.id}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`p-8 rounded-2xl border text-center space-y-2 text-slate-500 ${
                  isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
                }`}
              >
                <FileText className={`w-8 h-8 mx-auto ${isLight ? 'text-slate-300' : 'text-slate-600'}`} />
                <p className="text-xs">Select a dossier from the registry to inspect the complete legal brief and client particulars.</p>
              </div>
            )}
          </div>
        </div>
          </>
        )}
      </div>

      {/* Log New Meeting Modal */}
      {meetingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
        >
          <form
            onSubmit={handleSaveMeeting}
            className={`relative w-full max-w-xl border rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
              isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#0F172A] border-slate-700 text-white'
            }`}
          >
            <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <div className="flex items-center gap-2">
                <ClipboardList className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                <h3 className={`font-serif font-bold text-base ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                  Log Client Meeting &amp; Discussion Minutes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMeetingModalOpen(false)}
                className={`p-1 rounded-lg cursor-pointer ${isLight ? 'text-slate-400 hover:text-slate-900' : 'text-slate-400 hover:text-white'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {meetingError && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs">
                {meetingError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Client Name *</label>
                <input
                  type="text"
                  value={meetingForm.clientName}
                  onChange={(e) => setMeetingForm({ ...meetingForm, clientName: e.target.value })}
                  placeholder="e.g. Ramesh Kulkarni"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Client Phone</label>
                <input
                  type="text"
                  value={meetingForm.clientPhone}
                  onChange={(e) => setMeetingForm({ ...meetingForm, clientPhone: e.target.value })}
                  placeholder="e.g. 9822488256"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Matter / Case Title</label>
                <input
                  type="text"
                  value={meetingForm.matterTitle}
                  onChange={(e) => setMeetingForm({ ...meetingForm, matterTitle: e.target.value })}
                  placeholder="e.g. 7/12 Title Search & Sale Deed Review"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Meeting Date &amp; Time</label>
                <input
                  type="datetime-local"
                  value={meetingForm.meetingDate}
                  onChange={(e) => setMeetingForm({ ...meetingForm, meetingDate: e.target.value })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Meeting Mode</label>
                <select
                  value={meetingForm.meetingMode}
                  onChange={(e) =>
                    setMeetingForm({ ...meetingForm, meetingMode: e.target.value as MeetingLog['meetingMode'] })
                  }
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                >
                  <option value="In-Person Chamber">In-Person Office</option>
                  <option value="Video / Online Meet">Video / Online Meet</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="Court Appearance">Court Appearance</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  What Happened in the Meeting (Discussion &amp; Key Points) *
                </label>
                <textarea
                  rows={4}
                  value={meetingForm.discussionSummary}
                  onChange={(e) => setMeetingForm({ ...meetingForm, discussionSummary: e.target.value })}
                  placeholder="Record what was discussed, client instructions, legal advice given, and decisions made..."
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden font-sans ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Documents Submitted / Reviewed
                </label>
                <input
                  type="text"
                  value={meetingForm.documentsReviewed}
                  onChange={(e) => setMeetingForm({ ...meetingForm, documentsReviewed: e.target.value })}
                  placeholder="e.g. 7/12 extract, Index II, Aadhaar copy, draft MoU"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Next Action Item</label>
                <input
                  type="text"
                  value={meetingForm.nextAction}
                  onChange={(e) => setMeetingForm({ ...meetingForm, nextAction: e.target.value })}
                  placeholder="e.g. Prepare draft sale deed"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Next Follow-up Date</label>
                <input
                  type="date"
                  value={meetingForm.nextFollowUpDate}
                  onChange={(e) => setMeetingForm({ ...meetingForm, nextFollowUpDate: e.target.value })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>
            </div>

            <div className={`pt-2 flex items-center justify-end gap-2 border-t ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <button
                type="button"
                onClick={() => setMeetingModalOpen(false)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSavingMeeting}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer ${
                  isLight ? 'bg-[#0A192F] hover:bg-[#112240] text-white' : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSavingMeeting ? 'Saving...' : 'Save Meeting Log'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Court Hearing / Deadline Modal */}
      {calendarModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
        >
          <form
            onSubmit={handleSaveCalendarEvent}
            className={`relative w-full max-w-xl border rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
              isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#0F172A] border-slate-700 text-white'
            }`}
          >
            <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <div className="flex items-center gap-2">
                <Calendar className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                <h3 className={`font-serif font-bold text-base ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                  Add Court Hearing, Filing Deadline or Appointment
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCalendarModalOpen(false)}
                className={`p-1 rounded-lg cursor-pointer ${isLight ? 'text-slate-400 hover:text-slate-900' : 'text-slate-400 hover:text-white'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {calendarError && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs">
                {calendarError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Title / Matter Description *</label>
                <input
                  type="text"
                  value={calendarForm.title}
                  onChange={(e) => setCalendarForm({ ...calendarForm, title: e.target.value })}
                  placeholder="e.g. Written Statement Filing Deadline / Civil Suit Hearing"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Event Category</label>
                <select
                  value={calendarForm.eventType}
                  onChange={(e) => setCalendarForm({ ...calendarForm, eventType: e.target.value as CalendarEventType })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                >
                  <option value="Court Hearing">Court Hearing</option>
                  <option value="Filing Deadline">Filing Deadline</option>
                  <option value="Client Appointment">Client Appointment</option>
                  <option value="Sub-Registrar / Registration">Sub-Registrar / Registration</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Priority</label>
                <select
                  value={calendarForm.priority}
                  onChange={(e) =>
                    setCalendarForm({ ...calendarForm, priority: e.target.value as 'Critical' | 'High' | 'Normal' })
                  }
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                >
                  <option value="Critical">Critical (Statutory)</option>
                  <option value="High">High</option>
                  <option value="Normal">Normal</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Date *</label>
                <input
                  type="date"
                  value={calendarForm.date}
                  onChange={(e) => setCalendarForm({ ...calendarForm, date: e.target.value })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Time</label>
                <input
                  type="time"
                  value={calendarForm.time}
                  onChange={(e) => setCalendarForm({ ...calendarForm, time: e.target.value })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Court / Venue</label>
                <input
                  type="text"
                  value={calendarForm.courtOrVenue}
                  onChange={(e) => setCalendarForm({ ...calendarForm, courtOrVenue: e.target.value })}
                  placeholder="e.g. Pune District Court, Shivajinagar"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Case / Suit Number</label>
                <input
                  type="text"
                  value={calendarForm.caseNumber}
                  onChange={(e) => setCalendarForm({ ...calendarForm, caseNumber: e.target.value })}
                  placeholder="e.g. RCS/412/2025"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Client Name</label>
                <input
                  type="text"
                  value={calendarForm.clientName}
                  onChange={(e) => setCalendarForm({ ...calendarForm, clientName: e.target.value })}
                  placeholder="e.g. Rajeshwar Deshmukh"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Automatic Reminder</label>
                <select
                  value={calendarForm.reminderDaysBefore}
                  onChange={(e) => setCalendarForm({ ...calendarForm, reminderDaysBefore: Number(e.target.value) })}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                >
                  <option value={0}>Same day</option>
                  <option value={1}>1 day before</option>
                  <option value={3}>3 days before</option>
                  <option value={7}>7 days before</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Notes / Stage of Proceeding</label>
                <textarea
                  rows={2}
                  value={calendarForm.notes}
                  onChange={(e) => setCalendarForm({ ...calendarForm, notes: e.target.value })}
                  placeholder="e.g. Carry original 7/12 extract and certified copy of Index II"
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden font-sans ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                />
              </div>
            </div>

            <div className={`pt-2 flex items-center justify-end gap-2 border-t ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <button
                type="button"
                onClick={() => setCalendarModalOpen(false)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSavingCalendar}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer ${
                  isLight ? 'bg-[#0A192F] hover:bg-[#112240] text-white' : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSavingCalendar ? 'Saving...' : 'Save to Calendar'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Matter Details Modal */}
      {editingInquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
        >
          <div
            className={`relative w-full max-w-lg border rounded-2xl p-6 shadow-2xl space-y-4 ${
              isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#0F172A] border-slate-700 text-white'
            }`}
          >
            <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <div className="flex items-center gap-2">
                <Edit3 className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                <h3 className={`font-serif font-bold text-base ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>Edit Inquiry / Case Brief</h3>
              </div>
              <button
                onClick={() => setEditingInquiry(null)}
                className={`p-1 rounded-lg cursor-pointer ${isLight ? 'text-slate-400 hover:text-slate-900' : 'text-slate-400 hover:text-white'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Matter / Case Title:</label>
                <input
                  type="text"
                  value={editingInquiry.caseTitle}
                  onChange={(e) =>
                    setEditingInquiry({ ...editingInquiry, caseTitle: e.target.value })
                  }
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                  placeholder="e.g. Registered Rent Agreement Inquiry"
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Client Statement / Spoken Query:</label>
                <textarea
                  value={editingInquiry.briefDescription}
                  onChange={(e) =>
                    setEditingInquiry({ ...editingInquiry, briefDescription: e.target.value })
                  }
                  rows={3}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden font-sans ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                  placeholder="Client query"
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Chamber Legal Brief / Summary:</label>
                <textarea
                  value={editingInquiry.aiSummary}
                  onChange={(e) =>
                    setEditingInquiry({ ...editingInquiry, aiSummary: e.target.value })
                  }
                  rows={4}
                  className={`w-full p-2.5 rounded-lg border focus:outline-hidden font-sans ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-amber-600'
                      : 'bg-slate-900 border-slate-700 text-white focus:border-amber-400'
                  }`}
                  placeholder="Legal brief summary"
                />
              </div>
            </div>

            <div className={`pt-2 flex items-center justify-end gap-2 border-t ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
              <button
                type="button"
                onClick={() => setEditingInquiry(null)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer ${
                  isLight ? 'bg-[#0A192F] hover:bg-[#112240] text-white' : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
