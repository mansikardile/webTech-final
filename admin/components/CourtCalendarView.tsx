import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BellRing,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gavel,
  MapPin,
  Plus,
  Trash2,
  User,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';

export type CalendarEventType =
  | 'Court Hearing'
  | 'Filing Deadline'
  | 'Client Appointment'
  | 'Sub-Registrar / Registration';

export type CalendarEventStatus = 'Upcoming' | 'Completed' | 'Adjourned' | 'Missed';

export interface CalendarEventItem {
  id: string;
  title: string;
  eventType: CalendarEventType;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  courtOrVenue?: string;
  caseNumber?: string;
  clientName?: string;
  priority: 'Critical' | 'High' | 'Normal';
  reminderDaysBefore: number;
  status: CalendarEventStatus;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

interface CourtCalendarViewProps {
  events: CalendarEventItem[];
  isLoading: boolean;
  isSyncing?: boolean;
  onSyncBookings: () => void;
  onOpenNewEvent: (prefillDate?: string) => void;
  onUpdateStatus: (id: string, status: CalendarEventStatus) => void;
  onDeleteEvent: (id: string) => void;
}

export function getCalendarAlerts(events: CalendarEventItem[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = today.toISOString().slice(0, 10);

  const missed: CalendarEventItem[] = [];
  const approaching: CalendarEventItem[] = [];

  for (const ev of events) {
    if (ev.status === 'Completed' || ev.status === 'Adjourned') continue;
    if (ev.status === 'Missed' || ev.date < todayIso) {
      missed.push(ev);
      continue;
    }
    const evDate = new Date(`${ev.date}T00:00:00`);
    const diffDays = Math.ceil((evDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const lead = typeof ev.reminderDaysBefore === 'number' ? ev.reminderDaysBefore : 1;
    if (diffDays >= 0 && diffDays <= Math.max(lead, 1)) {
      approaching.push(ev);
    }
  }

  return { missed, approaching };
}

export const CourtCalendarView: React.FC<CourtCalendarViewProps> = ({
  events,
  isLoading,
  isSyncing = false,
  onSyncBookings,
  onOpenNewEvent,
  onUpdateStatus,
  onDeleteEvent,
}) => {
  const { isLight } = useTheme();
  const today = new Date();
  const todayIso = today.toISOString().slice(0, 10);

  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [notifPermission, setNotifPermission] = useState<string>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  const { missed, approaching } = getCalendarAlerts(events);

  const requestBrowserNotifications = async () => {
    if (typeof Notification === 'undefined') return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
    if (perm === 'granted' && (missed.length > 0 || approaching.length > 0)) {
      new Notification('Legal Calendar Reminders Active', {
        body: `${missed.length} overdue/missed and ${approaching.length} approaching deadlines or hearings.`,
      });
    }
  };

  // Calendar grid calculation
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) daysArray.push(null);
  for (let d = 1; d <= daysInMonth; d++) daysArray.push(d);

  const formatDayIso = (day: number) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const filteredEvents = events.filter((ev) => typeFilter === 'all' || ev.eventType === typeFilter);

  const selectedDateEvents = filteredEvents
    .filter((ev) => ev.date === selectedDate)
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  const upcomingEvents = filteredEvents
    .filter((ev) => ev.date >= todayIso && ev.status === 'Upcoming')
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const getTypeBadgeClasses = (type: CalendarEventType) => {
    switch (type) {
      case 'Filing Deadline':
        return isLight
          ? 'bg-rose-50 text-rose-700 border-rose-200'
          : 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      case 'Court Hearing':
        return isLight
          ? 'bg-amber-50 text-amber-800 border-amber-200'
          : 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Sub-Registrar / Registration':
        return isLight
          ? 'bg-blue-50 text-blue-700 border-blue-200'
          : 'bg-blue-500/15 text-blue-300 border-blue-500/30';
      default:
        return isLight
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-lg font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
            Court Hearing &amp; Statutory Deadline Manager
          </h2>
          <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Track court dates, filing deadlines, Sub-Registrar appointments, and automated reminders.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onSyncBookings}
            disabled={isSyncing}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isLight
                ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
            title="Sync Cal.com booked consultations & register follow-ups"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-amber-600 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Booked Consultations'}</span>
          </button>

          {notifPermission !== 'unsupported' && notifPermission !== 'granted' && (
            <button
              type="button"
              onClick={requestBrowserNotifications}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <BellRing className="w-3.5 h-3.5 text-amber-600" />
              <span>Enable Desktop Reminders</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenNewEvent(selectedDate)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
              isLight
                ? 'bg-[#0A192F] hover:bg-[#112240] text-white'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Add Hearing / Deadline</span>
          </button>
        </div>
      </div>

      {/* Missed & Approaching Deadlines Notification Strip */}
      {(missed.length > 0 || approaching.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {missed.length > 0 && (
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isLight
                  ? 'bg-rose-50 border-rose-200 text-rose-950'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-100'
              }`}
            >
              <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${isLight ? 'text-rose-600' : 'text-rose-400'}`} />
              <div className="space-y-1 text-xs flex-1">
                <p className="font-bold">
                  {missed.length} Missed / Overdue {missed.length === 1 ? 'Item' : 'Items'}
                </p>
                <ul className="space-y-1">
                  {missed.slice(0, 3).map((ev) => (
                    <li key={ev.id} className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDate(ev.date)}
                        className="underline underline-offset-2 text-left truncate cursor-pointer"
                      >
                        {ev.title} ({ev.date})
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(ev.id, 'Completed')}
                        className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-semibold shrink-0 cursor-pointer"
                      >
                        Mark Done
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {approaching.length > 0 && (
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isLight
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-100'
              }`}
            >
              <Bell className={`w-5 h-5 shrink-0 mt-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
              <div className="space-y-1 text-xs flex-1">
                <p className="font-bold">
                  {approaching.length} Approaching {approaching.length === 1 ? 'Reminder' : 'Reminders'}
                </p>
                <ul className="space-y-1">
                  {approaching.slice(0, 3).map((ev) => (
                    <li key={ev.id} className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDate(ev.date)}
                        className="underline underline-offset-2 text-left truncate cursor-pointer"
                      >
                        {ev.title} — {ev.date === todayIso ? 'Today' : ev.date} at {ev.time}
                      </button>
                      <span className="text-[10px] font-mono opacity-75 shrink-0">{ev.eventType}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {(
          [
            'all',
            'Court Hearing',
            'Filing Deadline',
            'Client Appointment',
            'Sub-Registrar / Registration',
          ] as const
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setTypeFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              typeFilter === cat
                ? isLight
                  ? 'bg-[#0A192F] text-white border-[#0A192F]'
                  : 'bg-amber-400 text-slate-950 border-amber-400 font-semibold'
                : isLight
                ? 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat === 'all' ? 'All Schedule Items' : cat}
          </button>
        ))}
      </div>

      {/* Main Split: Monthly Calendar (Left) + Daily Schedule Overview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Monthly Calendar */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-5 ${
            isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-base font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
              {currentMonth.toLocaleString('en-IN', { month: 'long', year: 'numeric' })}
            </h3>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                  setSelectedDate(todayIso);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
                aria-label="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
                aria-label="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1.5">
            {daysArray.map((day, idx) => {
              if (!day) {
                return <div key={`empty-${idx}`} className="h-16 sm:h-20 rounded-lg" />;
              }
              const dayIso = formatDayIso(day);
              const dayEvents = filteredEvents.filter((ev) => ev.date === dayIso);
              const isToday = dayIso === todayIso;
              const isSelected = dayIso === selectedDate;

              return (
                <button
                  key={dayIso}
                  type="button"
                  onClick={() => setSelectedDate(dayIso)}
                  className={`h-16 sm:h-20 p-1.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? isLight
                        ? 'border-amber-600 bg-amber-50/70 ring-1 ring-amber-600/30'
                        : 'border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/40'
                      : isToday
                      ? isLight
                        ? 'border-[#0A192F]/40 bg-slate-50'
                        : 'border-amber-400/40 bg-slate-800/60'
                      : isLight
                      ? 'border-slate-100 hover:border-slate-300 bg-white'
                      : 'border-slate-800 hover:border-slate-700 bg-slate-950/50'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-semibold ${
                      isToday
                        ? isLight
                          ? 'text-amber-700'
                          : 'text-amber-400'
                        : isLight
                        ? 'text-slate-700'
                        : 'text-slate-300'
                    }`}
                  >
                    {day}
                  </span>

                  {dayEvents.length > 0 && (
                    <div className="space-y-0.5 w-full overflow-hidden">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <div
                          key={ev.id}
                          className={`text-[9px] truncate px-1 py-0.5 rounded font-medium ${
                            ev.eventType === 'Filing Deadline'
                              ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                              : ev.eventType === 'Court Hearing'
                              ? 'bg-amber-500/25 text-amber-900 dark:text-amber-200'
                              : 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {ev.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="text-[9px] text-slate-400 font-mono">+{dayEvents.length - 2} more</span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Daily Schedule Overview & Upcoming Queue */}
        <div className="lg:col-span-5 space-y-5">
          {/* Selected Date Daily Overview */}
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/70 dark:border-slate-800">
              <div>
                <span className={`text-[10px] uppercase font-mono tracking-wider block ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                  Daily Schedule Overview
                </span>
                <h3 className={`text-base font-serif font-bold ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                  {selectedDate === todayIso
                    ? `Today · ${new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-IN', { dateStyle: 'medium' })}`
                    : new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-IN', { dateStyle: 'full' })}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onOpenNewEvent(selectedDate)}
                className={`p-2 rounded-lg border cursor-pointer ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                }`}
                title="Add item on this date"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {isLoading ? (
              <p className="text-xs text-slate-500 py-4 text-center">Loading schedule...</p>
            ) : selectedDateEvents.length === 0 ? (
              <div className="py-8 text-center space-y-2 text-xs text-slate-500">
                <CalendarIcon className="w-7 h-7 mx-auto opacity-40" />
                <p>No hearings, deadlines, or appointments scheduled for this date.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDateEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className={`p-3.5 rounded-xl border space-y-2 text-xs ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${getTypeBadgeClasses(ev.eventType)}`}>
                          {ev.eventType}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ev.time}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteEvent(ev.id)}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        title="Delete event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className={`font-semibold text-sm ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                      {ev.title}
                    </h4>

                    <div className="space-y-1 text-[11px] text-slate-500">
                      {ev.courtOrVenue && (
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 shrink-0 text-amber-600" />
                          {ev.courtOrVenue.startsWith('http') ? (
                            <a
                              href={ev.courtOrVenue}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:underline font-medium inline-flex items-center gap-1"
                            >
                              <span>Join Consultation Link</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span>{ev.courtOrVenue}</span>
                          )}
                        </p>
                      )}
                      {(ev.caseNumber || ev.clientName) && (
                        <p className="flex items-center gap-2 flex-wrap">
                          {ev.caseNumber && (
                            <span className="flex items-center gap-1 font-mono">
                              <Gavel className="w-3 h-3" />
                              {ev.caseNumber}
                            </span>
                          )}
                          {ev.clientName && (
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {ev.clientName}
                            </span>
                          )}
                        </p>
                      )}
                      {ev.notes && <p className="italic pt-0.5">{ev.notes}</p>}
                    </div>

                    {/* Quick Status Controls */}
                    <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase text-slate-500">
                        Status: <strong>{ev.status}</strong>
                      </span>
                      <div className="flex items-center gap-1.5">
                        {ev.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(ev.id, 'Completed')}
                            className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Done</span>
                          </button>
                        )}
                        {ev.status === 'Upcoming' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(ev.id, 'Adjourned')}
                            className={`px-2 py-1 rounded text-[10px] font-semibold border cursor-pointer ${
                              isLight
                                ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                                : 'bg-slate-800 border-slate-700 text-slate-300'
                            }`}
                          >
                            Adjourned
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Queue */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-slate-900 border-slate-800'
            }`}
          >
            <h4 className={`text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Next Upcoming Hearings &amp; Deadlines ({upcomingEvents.length})
            </h4>

            {upcomingEvents.length === 0 ? (
              <p className="text-xs text-slate-500">No upcoming items scheduled.</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {upcomingEvents.slice(0, 6).map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedDate(ev.date)}
                    className={`w-full text-left p-2.5 rounded-lg border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isLight
                        ? 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                        : 'bg-slate-950 hover:bg-slate-800 border-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`text-xs font-semibold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {ev.title}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate">
                        {ev.eventType} {ev.courtOrVenue ? `· ${ev.courtOrVenue}` : ''}
                      </p>
                    </div>
                    <span className={`text-[10px] font-mono shrink-0 font-semibold ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                      {ev.date}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
