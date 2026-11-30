import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Trash2,
  User,
  Users,
  Video,
  CheckCircle2,
  ClipboardList,
  Briefcase,
} from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';

export interface MeetingLog {
  id: string;
  inquiryId?: string | null;
  clientName: string;
  clientPhone?: string;
  matterTitle: string;
  meetingDate: string;
  meetingMode: 'In-Person Chamber' | 'Video / Online Meet' | 'Phone Call' | 'Court Appearance';
  discussionSummary: string;
  documentsReviewed?: string;
  nextAction?: string;
  nextFollowUpDate?: string;
  clientStatus: 'Active Matter' | 'Documentation Pending' | 'Follow-up Scheduled' | 'Closed';
  createdAt: string;
  updatedAt?: string;
}

interface ClientMeetingsViewProps {
  meetings: MeetingLog[];
  isLoading: boolean;
  onOpenNewMeeting: (prefill?: Partial<MeetingLog>) => void;
  onDeleteMeeting: (id: string) => void;
  onUpdateMeetingStatus: (id: string, status: MeetingLog['clientStatus']) => void;
}

export const ClientMeetingsView: React.FC<ClientMeetingsViewProps> = ({
  meetings,
  isLoading,
  onOpenNewMeeting,
  onDeleteMeeting,
  onUpdateMeetingStatus,
}) => {
  const { isLight } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingLog | null>(null);

  const activeMeeting = selectedMeeting
    ? meetings.find((m) => m.id === selectedMeeting.id) || null
    : meetings[0] || null;

  const filteredMeetings = meetings.filter((m) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      m.clientName.toLowerCase().includes(q) ||
      (m.clientPhone || '').includes(q) ||
      m.matterTitle.toLowerCase().includes(q) ||
      m.discussionSummary.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q);

    const matchesMode = modeFilter === 'all' || m.meetingMode === modeFilter;
    const matchesStatus = statusFilter === 'all' || m.clientStatus === statusFilter;
    return matchesSearch && matchesMode && matchesStatus;
  });

  const uniqueClientsCount = new Set(
    meetings.map((m) => (m.clientPhone || m.clientName).toLowerCase().trim())
  ).size;

  const todayIso = new Date().toISOString().slice(0, 10);
  const upcomingFollowUpsCount = meetings.filter(
    (m) => m.nextFollowUpDate && m.nextFollowUpDate >= todayIso && m.clientStatus !== 'Closed'
  ).length;

  const activeMattersCount = meetings.filter((m) => m.clientStatus !== 'Closed').length;

  const getModeIcon = (mode: MeetingLog['meetingMode']) => {
    switch (mode) {
      case 'Video / Online Meet':
        return <Video className="w-3 h-3" />;
      case 'Phone Call':
        return <Phone className="w-3 h-3" />;
      case 'Court Appearance':
        return <Briefcase className="w-3 h-3" />;
      default:
        return <MapPin className="w-3 h-3" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action & Summary Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-lg font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
            Client &amp; Consultation Register
          </h2>
          <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Chronological office record of client consultations, discussion minutes, scrutinized documents, and scheduled follow-ups.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenNewMeeting()}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer shrink-0 ${
            isLight
              ? 'bg-[#0A192F] hover:bg-[#112240] text-white'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Record Consultation</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div
          className={`p-4 rounded-xl border shadow-xs ${
            isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
          }`}
        >
          <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            <span className="text-xs font-medium">Logged Meetings</span>
            <ClipboardList className="w-4 h-4 opacity-70" />
          </div>
          <div className={`text-2xl font-bold font-mono ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
            {meetings.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Total consultation records</div>
        </div>

        <div
          className={`p-4 rounded-xl border shadow-xs ${
            isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
          }`}
        >
          <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
            <span className="text-xs font-medium">Clients Tracked</span>
            <Users className="w-4 h-4 opacity-80" />
          </div>
          <div className={`text-2xl font-bold font-mono ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
            {uniqueClientsCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Unique client profiles</div>
        </div>

        <div
          className={`p-4 rounded-xl border shadow-xs ${
            isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
          }`}
        >
          <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>
            <span className="text-xs font-medium">Upcoming Follow-ups</span>
            <Calendar className="w-4 h-4 opacity-80" />
          </div>
          <div className={`text-2xl font-bold font-mono ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>
            {upcomingFollowUpsCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Scheduled next dates</div>
        </div>

        <div
          className={`p-4 rounded-xl border shadow-xs ${
            isLight ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
          }`}
        >
          <div className={`flex items-center justify-between mb-1 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
            <span className="text-xs font-medium">Active Matters</span>
            <CheckCircle2 className="w-4 h-4 opacity-80" />
          </div>
          <div className={`text-2xl font-bold font-mono ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
            {activeMattersCount}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Ongoing client files</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className={`p-4 rounded-xl border shadow-xs ${
          isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
        }`}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by client name, mobile, matter title, or meeting notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full border rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-hidden ${
                isLight
                  ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-600'
                  : 'bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:border-amber-400'
              }`}
            />
          </div>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
              isLight
                ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
            }`}
          >
            <option value="all">Mode: All Meetings</option>
            <option value="In-Person Chamber">In-Person Office</option>
            <option value="Video / Online Meet">Video / Online Meet</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Court Appearance">Court Appearance</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`border rounded-lg px-3 py-2 text-xs focus:outline-hidden ${
              isLight
                ? 'bg-slate-50 border-slate-200 text-slate-800 focus:border-amber-600'
                : 'bg-slate-950 border-slate-800 text-white focus:border-amber-400'
            }`}
          >
            <option value="all">Status: All</option>
            <option value="Active Matter">Active Matter</option>
            <option value="Documentation Pending">Documentation Pending</option>
            <option value="Follow-up Scheduled">Follow-up Scheduled</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Meeting List & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Meeting Logs List */}
        <div className="lg:col-span-7 space-y-3">
          {isLoading ? (
            <div className="p-12 text-center text-xs text-slate-500">Loading meeting logs...</div>
          ) : filteredMeetings.length === 0 ? (
            <div
              className={`p-12 rounded-xl border text-center space-y-3 ${
                isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <ClipboardList className={`w-8 h-8 mx-auto ${isLight ? 'text-slate-300' : 'text-slate-600'}`} />
              <h4 className={`text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                No meeting logs recorded yet
              </h4>
              <p className={`text-xs max-w-sm mx-auto ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                Log your first client consultation or promote an inquiry from the Intake Inbox to start tracking what happened in each meeting.
              </p>
              <button
                type="button"
                onClick={() => onOpenNewMeeting()}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  isLight
                    ? 'bg-[#0A192F] text-white hover:bg-[#112240]'
                    : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log First Meeting</span>
              </button>
            </div>
          ) : (
            filteredMeetings.map((meeting) => {
              const isSelected = activeMeeting?.id === meeting.id;
              return (
                <div
                  key={meeting.id}
                  onClick={() => setSelectedMeeting(meeting)}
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
                      <span
                        className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold flex items-center gap-1 border ${
                          isLight
                            ? 'bg-slate-100 text-slate-700 border-slate-200'
                            : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {getModeIcon(meeting.meetingMode)}
                        <span>{meeting.meetingMode}</span>
                      </span>

                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          meeting.clientStatus === 'Closed'
                            ? isLight
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-emerald-500/15 text-emerald-400'
                            : meeting.clientStatus === 'Follow-up Scheduled'
                            ? isLight
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-blue-500/15 text-blue-300'
                            : isLight
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {meeting.clientStatus}
                      </span>
                    </div>

                    <span className="text-[11px] text-slate-500 font-mono shrink-0">
                      {new Date(meeting.meetingDate).toLocaleDateString()} ·{' '}
                      {new Date(meeting.meetingDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <h4 className={`text-sm font-semibold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                      {meeting.clientName}
                    </h4>
                    {meeting.clientPhone && (
                      <span className={`text-xs font-mono ${isLight ? 'text-amber-700' : 'text-amber-300/90'}`}>
                        {meeting.clientPhone}
                      </span>
                    )}
                  </div>

                  <p className={`text-xs font-medium truncate ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                    {meeting.matterTitle}
                  </p>

                  <p className={`text-xs line-clamp-2 mt-1 leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {meeting.discussionSummary}
                  </p>

                  {meeting.nextFollowUpDate && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-[11px] text-blue-600 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>Next Follow-up: {meeting.nextFollowUpDate}</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Right: Meeting Detail Drawer */}
        <div className="lg:col-span-5 sticky top-20">
          {activeMeeting ? (
            <div
              className={`rounded-2xl border p-5 space-y-4 ${
                isLight
                  ? 'bg-white border-slate-200 shadow-lg shadow-slate-200/60'
                  : 'bg-slate-900 border-slate-800 shadow-xl'
              }`}
            >
              <div className={`flex items-start justify-between pb-3 border-b ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
                <div>
                  <span className={`text-[10px] uppercase font-mono block mb-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                    Meeting Record: {activeMeeting.id}
                  </span>
                  <h3 className={`text-base font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                    {activeMeeting.matterTitle}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    {new Date(activeMeeting.meetingDate).toLocaleString()} · {activeMeeting.meetingMode}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteMeeting(activeMeeting.id)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isLight
                      ? 'text-slate-400 hover:text-rose-600 hover:bg-slate-100'
                      : 'text-slate-500 hover:text-red-400 hover:bg-slate-800'
                  }`}
                  title="Delete meeting log"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Client Info */}
              <div
                className={`p-3.5 rounded-xl border space-y-1.5 text-xs ${
                  isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Client:</span>
                  <span className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    {activeMeeting.clientName}
                  </span>
                </div>
                {activeMeeting.clientPhone && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Phone:</span>
                    <a
                      href={`tel:${activeMeeting.clientPhone}`}
                      className={`font-mono font-semibold hover:underline ${isLight ? 'text-amber-700' : 'text-amber-400'}`}
                    >
                      {activeMeeting.clientPhone}
                    </a>
                  </div>
                )}
                {activeMeeting.inquiryId && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Linked Inquiry:</span>
                    <span className="font-mono text-[11px]">{activeMeeting.inquiryId}</span>
                  </div>
                )}
              </div>

              {/* Client Status Updater */}
              <div className="space-y-1.5 text-xs">
                <label className={`font-medium block ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Client Matter Status:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      'Active Matter',
                      'Documentation Pending',
                      'Follow-up Scheduled',
                      'Closed',
                    ] as MeetingLog['clientStatus'][]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onUpdateMeetingStatus(activeMeeting.id, st)}
                      className={`py-1.5 px-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        activeMeeting.clientStatus === st
                          ? isLight
                            ? 'bg-[#0A192F] text-white font-semibold'
                            : 'bg-amber-400 text-slate-950 font-bold'
                          : isLight
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* What Happened in the Meet */}
              <div className="space-y-1 text-xs">
                <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  Minutes of Consultation
                </span>
                <div
                  className={`p-3 rounded-lg border text-xs leading-relaxed whitespace-pre-line ${
                    isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  {activeMeeting.discussionSummary}
                </div>
              </div>

              {/* Documents Reviewed */}
              {activeMeeting.documentsReviewed && (
                <div className="space-y-1 text-xs">
                  <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Documents Scrutinized / Submitted
                  </span>
                  <div
                    className={`p-3 rounded-lg border text-xs leading-relaxed ${
                      isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    {activeMeeting.documentsReviewed}
                  </div>
                </div>
              )}

              {/* Next Action & Follow-up */}
              {(activeMeeting.nextAction || activeMeeting.nextFollowUpDate) && (
                <div
                  className={`p-3 rounded-lg border text-xs space-y-1 ${
                    isLight ? 'bg-amber-50 border-amber-200 text-slate-800' : 'bg-amber-500/10 border-amber-500/20 text-slate-200'
                  }`}
                >
                  <span className={`text-[11px] uppercase tracking-wider font-semibold block ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
                    Action Items &amp; Next Date
                  </span>
                  {activeMeeting.nextAction && <p>{activeMeeting.nextAction}</p>}
                  {activeMeeting.nextFollowUpDate && (
                    <p className="font-mono text-[11px]">Next Follow-up Date: {activeMeeting.nextFollowUpDate}</p>
                  )}
                </div>
              )}

              {/* Quick Follow-up & Connect Buttons */}
              <div className="pt-2 space-y-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    onOpenNewMeeting({
                      clientName: activeMeeting.clientName,
                      clientPhone: activeMeeting.clientPhone,
                      matterTitle: activeMeeting.matterTitle,
                      inquiryId: activeMeeting.inquiryId,
                    })
                  }
                  className={`w-full py-2.5 px-3 rounded-lg font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-[#0A192F] hover:bg-[#112240] text-white'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Record Follow-up Consultation</span>
                </button>

                {activeMeeting.clientPhone && (
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${activeMeeting.clientPhone}`}
                      className={`py-2 px-3 rounded-lg font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                        isLight
                          ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                          : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </a>
                    <a
                      href={`https://wa.me/${activeMeeting.clientPhone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 text-slate-500 ${
                isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
              }`}
            >
              <FileText className={`w-8 h-8 mx-auto ${isLight ? 'text-slate-300' : 'text-slate-600'}`} />
              <p className="text-xs">Select a meeting log to review full discussion minutes and client track details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
