import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { generateAIIntakeSummary } from './shared/aiIntakeService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Body parsing with size limit (supports JSON and Twilio/Exotel form-encoded webhooks)
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Ensure inquiries, meetings & calendar storage directory exists
// On Vercel serverless, the repo directory is read-only, so copy seed data to /tmp/data
const seedDataDir = path.resolve(__dirname, 'data');
const isVercel = !!process.env.VERCEL;
const dataDir = isVercel ? '/tmp/data' : seedDataDir;
const inquiriesFile = path.resolve(dataDir, 'inquiries.json');
const meetingsFile = path.resolve(dataDir, 'meetings.json');
const calendarFile = path.resolve(dataDir, 'calendar.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

for (const fileName of ['inquiries.json', 'meetings.json', 'calendar.json']) {
  const targetPath = path.resolve(dataDir, fileName);
  if (!fs.existsSync(targetPath)) {
    const seedPath = path.resolve(seedDataDir, fileName);
    if (isVercel && fs.existsSync(seedPath)) {
      fs.copyFileSync(seedPath, targetPath);
    } else {
      fs.writeFileSync(targetPath, JSON.stringify([], null, 2), 'utf-8');
    }
  }
}

// Helper: Convert UTC/ISO timestamp to IST (Asia/Kolkata) YYYY-MM-DD and HH:mm
function toIstDateAndTime(isoString: string): { date: string; time: string } {
  const dt = new Date(isoString);
  const istParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(dt);

  const get = (t: string) => istParts.find((p) => p.type === t)?.value || '00';
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    time: `${get('hour')}:${get('minute')}`,
  };
}

// Helper: Extract Cal.com booking from a transcript and upsert into data/calendar.json
function syncCalBookingFromTranscript(rawTranscript: string, fallbackClientName?: string, sourceInquiryId?: string): boolean {
  if (!rawTranscript) return false;
  const bookingMatch = rawTranscript.match(/\{"status":"success","data":\{[\s\S]*?\}\}(?=\s*(?:Client:|Advocate|Chamber|$))/);
  if (!bookingMatch) return false;

  try {
    const parsed = JSON.parse(bookingMatch[0]);
    const d = parsed?.data;
    if (!d || !d.start) return false;

    const { date, time } = toIstDateAndTime(d.start);
    const externalKey = d.uid || String(d.id || sourceInquiryId || '');
    const clientName = d.attendees?.[0]?.name || d.bookingFieldsResponses?.name || fallbackClientName || 'Client';
    const meetingUrl = d.meetingUrl || d.location || 'Online Consultation';

    const currentCalendar = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    const existingIdx = currentCalendar.findIndex(
      (ev: any) => (externalKey && ev.externalBookingId === externalKey) || (sourceInquiryId && ev.sourceInquiryId === sourceInquiryId)
    );

    const eventPayload = {
      id: existingIdx !== -1 ? currentCalendar[existingIdx].id : `CAL-BOOK-${date.replace(/-/g, '').slice(2)}-${Math.floor(1000 + Math.random() * 9000)}`,
      externalBookingId: externalKey || null,
      sourceInquiryId: sourceInquiryId || null,
      title: `Online Consultation · ${clientName}`,
      eventType: 'Client Appointment',
      date,
      time,
      courtOrVenue: meetingUrl,
      caseNumber: sourceInquiryId || '',
      clientName,
      priority: 'High',
      reminderDaysBefore: 1,
      status: existingIdx !== -1 ? currentCalendar[existingIdx].status : 'Upcoming',
      notes: d.title ? `Booked via Voice Desk (${d.title})` : 'Booked via Voice Desk',
      createdAt: existingIdx !== -1 ? currentCalendar[existingIdx].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (existingIdx !== -1) {
      currentCalendar[existingIdx] = eventPayload;
    } else {
      currentCalendar.unshift(eventPayload);
    }
    fs.writeFileSync(calendarFile, JSON.stringify(currentCalendar, null, 2), 'utf-8');
    return true;
  } catch {
    return false;
  }
}

// In-memory rate limiting map
const ipRateMap = new Map<string, { count: number; firstRequestTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 15;

// Basic spam / rate limit middleware
function rateLimiter(req: Request, res: Response, next: () => void) {
  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const now = Date.now();

  const record = ipRateMap.get(clientIp);
  if (!record) {
    ipRateMap.set(clientIp, { count: 1, firstRequestTime: now });
    return next();
  }

  if (now - record.firstRequestTime > RATE_LIMIT_WINDOW_MS) {
    ipRateMap.set(clientIp, { count: 1, firstRequestTime: now });
    return next();
  }

  record.count += 1;
  if (record.count > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a minute before submitting another inquiry.',
    });
  }

  next();
}

// Health check endpoint
app.get('/api/inquiries/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    office: 'Adv. Neelam Kardile – Advocate Office, Pune',
    location: 'Vishrantwadi, Pune, Maharashtra',
    aiVoiceHelpline: 'active',
    geminiConfigured: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    timestamp: new Date().toISOString(),
  });
});

// List Inquiries (for chamber review)
app.get('/api/inquiries', (_req: Request, res: Response) => {
  try {
    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    res.json({
      success: true,
      count: currentData.length,
      inquiries: currentData,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not read inquiries' });
  }
});

// Update Inquiry Status / Chamber Notes (Admin)
app.patch('/api/inquiries/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, chamberNotes, caseTitle, briefDescription, aiSummary } = req.body;

    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    const index = currentData.findIndex((item: any) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }

    if (status !== undefined) currentData[index].status = status;
    if (chamberNotes !== undefined) currentData[index].chamberNotes = chamberNotes;
    if (caseTitle !== undefined) currentData[index].caseTitle = caseTitle;
    if (briefDescription !== undefined) currentData[index].briefDescription = briefDescription;
    if (aiSummary !== undefined) currentData[index].aiSummary = aiSummary;
    currentData[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(inquiriesFile, JSON.stringify(currentData, null, 2), 'utf-8');

    return res.json({
      success: true,
      message: 'Inquiry updated successfully',
      inquiry: currentData[index],
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to update inquiry' });
  }
});

// Delete Inquiry (Admin)
app.delete('/api/inquiries/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    const filtered = currentData.filter((item: any) => item.id !== id);

    if (filtered.length === currentData.length) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }

    fs.writeFileSync(inquiriesFile, JSON.stringify(filtered, null, 2), 'utf-8');

    return res.json({
      success: true,
      message: 'Inquiry deleted successfully',
      remainingCount: filtered.length,
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to delete inquiry' });
  }
});

// ═══════════════════════════════════════════════
// Client Tracking & Meeting Logs API (Admin)
// ═══════════════════════════════════════════════

app.get('/api/meetings', (_req: Request, res: Response) => {
  try {
    const currentData = JSON.parse(fs.readFileSync(meetingsFile, 'utf-8'));
    return res.json({
      success: true,
      count: currentData.length,
      meetings: currentData,
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Could not read meeting logs' });
  }
});

app.post('/api/meetings', (req: Request, res: Response) => {
  try {
    const {
      inquiryId,
      clientName,
      clientPhone,
      matterTitle,
      meetingDate,
      meetingMode,
      discussionSummary,
      documentsReviewed,
      nextAction,
      nextFollowUpDate,
      clientStatus,
    } = req.body;

    if (!clientName || typeof clientName !== 'string' || clientName.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Client name is required.' });
    }

    if (!discussionSummary || typeof discussionSummary !== 'string' || discussionSummary.trim().length < 3) {
      return res.status(400).json({ success: false, error: 'Meeting discussion summary is required.' });
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const meetingId = `MTG-NK-${dateStr}-${randomSuffix}`;

    const newMeeting = {
      id: meetingId,
      inquiryId: inquiryId || null,
      clientName: clientName.trim(),
      clientPhone: clientPhone ? String(clientPhone).trim() : '',
      matterTitle: matterTitle ? String(matterTitle).trim() : 'General Legal Consultation',
      meetingDate: meetingDate || new Date().toISOString().slice(0, 16),
      meetingMode: meetingMode || 'In-Person Chamber',
      discussionSummary: discussionSummary.trim(),
      documentsReviewed: documentsReviewed ? String(documentsReviewed).trim() : '',
      nextAction: nextAction ? String(nextAction).trim() : '',
      nextFollowUpDate: nextFollowUpDate || '',
      clientStatus: clientStatus || 'Active Matter',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const currentData = JSON.parse(fs.readFileSync(meetingsFile, 'utf-8'));
    currentData.unshift(newMeeting);
    fs.writeFileSync(meetingsFile, JSON.stringify(currentData, null, 2), 'utf-8');

    // Sync follow-up date to Calendar if provided
    if (newMeeting.nextFollowUpDate) {
      try {
        const currentCalendar = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
        currentCalendar.unshift({
          id: `CAL-MTG-${newMeeting.nextFollowUpDate.replace(/-/g, '').slice(2)}-${Math.floor(1000 + Math.random() * 9000)}`,
          sourceMeetingId: newMeeting.id,
          title: `Follow-up: ${newMeeting.matterTitle}`,
          eventType: 'Client Appointment',
          date: newMeeting.nextFollowUpDate,
          time: '11:00',
          courtOrVenue: 'Advocate Office · Vishrantwadi, Pune',
          caseNumber: newMeeting.inquiryId || '',
          clientName: newMeeting.clientName,
          priority: 'Normal',
          reminderDaysBefore: 1,
          status: 'Upcoming',
          notes: newMeeting.nextAction || 'Scheduled follow-up from consultation register.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        fs.writeFileSync(calendarFile, JSON.stringify(currentCalendar, null, 2), 'utf-8');
      } catch {
        // ignore calendar sync error
      }
    }

    return res.status(201).json({
      success: true,
      meeting: newMeeting,
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to save meeting log' });
  }
});

app.patch('/api/meetings/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      matterTitle,
      meetingDate,
      meetingMode,
      discussionSummary,
      documentsReviewed,
      nextAction,
      nextFollowUpDate,
      clientStatus,
    } = req.body;

    const currentData = JSON.parse(fs.readFileSync(meetingsFile, 'utf-8'));
    const index = currentData.findIndex((m: any) => m.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Meeting log not found' });
    }

    if (matterTitle !== undefined) currentData[index].matterTitle = matterTitle;
    if (meetingDate !== undefined) currentData[index].meetingDate = meetingDate;
    if (meetingMode !== undefined) currentData[index].meetingMode = meetingMode;
    if (discussionSummary !== undefined) currentData[index].discussionSummary = discussionSummary;
    if (documentsReviewed !== undefined) currentData[index].documentsReviewed = documentsReviewed;
    if (nextAction !== undefined) currentData[index].nextAction = nextAction;
    if (nextFollowUpDate !== undefined) currentData[index].nextFollowUpDate = nextFollowUpDate;
    if (clientStatus !== undefined) currentData[index].clientStatus = clientStatus;
    currentData[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(meetingsFile, JSON.stringify(currentData, null, 2), 'utf-8');

    return res.json({
      success: true,
      meeting: currentData[index],
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to update meeting log' });
  }
});

app.delete('/api/meetings/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentData = JSON.parse(fs.readFileSync(meetingsFile, 'utf-8'));
    const filtered = currentData.filter((m: any) => m.id !== id);

    if (filtered.length === currentData.length) {
      return res.status(404).json({ success: false, error: 'Meeting log not found' });
    }

    fs.writeFileSync(meetingsFile, JSON.stringify(filtered, null, 2), 'utf-8');

    return res.json({
      success: true,
      remainingCount: filtered.length,
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to delete meeting log' });
  }
});

// ═══════════════════════════════════════════════
// Court Hearing & Deadline Manager API (Admin)
// ═══════════════════════════════════════════════

app.get('/api/calendar', (_req: Request, res: Response) => {
  try {
    const currentData = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    return res.json({
      success: true,
      count: currentData.length,
      events: currentData,
    });
  } catch {
    return res.status(500).json({ success: false, error: 'Could not read calendar events' });
  }
});

app.post('/api/calendar', (req: Request, res: Response) => {
  try {
    const {
      title,
      eventType,
      date,
      time,
      courtOrVenue,
      caseNumber,
      clientName,
      priority,
      reminderDaysBefore,
      status,
      notes,
    } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Event title is required.' });
    }
    if (!date || typeof date !== 'string') {
      return res.status(400).json({ success: false, error: 'Event date is required.' });
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const id = `CAL-NK-${dateStr}-${randomSuffix}`;

    const newEvent = {
      id,
      title: title.trim(),
      eventType: eventType || 'Court Hearing',
      date: date.trim(),
      time: time ? String(time).trim() : '10:30',
      courtOrVenue: courtOrVenue ? String(courtOrVenue).trim() : '',
      caseNumber: caseNumber ? String(caseNumber).trim() : '',
      clientName: clientName ? String(clientName).trim() : '',
      priority: priority || 'Normal',
      reminderDaysBefore: typeof reminderDaysBefore === 'number' ? reminderDaysBefore : 1,
      status: status || 'Upcoming',
      notes: notes ? String(notes).trim() : '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const currentData = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    currentData.unshift(newEvent);
    fs.writeFileSync(calendarFile, JSON.stringify(currentData, null, 2), 'utf-8');

    return res.status(201).json({
      success: true,
      event: newEvent,
    });
  } catch {
    return res.status(500).json({ success: false, error: 'Failed to create calendar event' });
  }
});

app.patch('/api/calendar/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const currentData = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    const index = currentData.findIndex((e: any) => e.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Calendar event not found' });
    }

    const allowedFields = [
      'title',
      'eventType',
      'date',
      'time',
      'courtOrVenue',
      'caseNumber',
      'clientName',
      'priority',
      'reminderDaysBefore',
      'status',
      'notes',
    ];
    for (const key of allowedFields) {
      if (updates[key] !== undefined) {
        currentData[index][key] = updates[key];
      }
    }
    currentData[index].updatedAt = new Date().toISOString();

    fs.writeFileSync(calendarFile, JSON.stringify(currentData, null, 2), 'utf-8');

    return res.json({
      success: true,
      event: currentData[index],
    });
  } catch {
    return res.status(500).json({ success: false, error: 'Failed to update calendar event' });
  }
});

app.delete('/api/calendar/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentData = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    const filtered = currentData.filter((e: any) => e.id !== id);

    if (filtered.length === currentData.length) {
      return res.status(404).json({ success: false, error: 'Calendar event not found' });
    }

    fs.writeFileSync(calendarFile, JSON.stringify(filtered, null, 2), 'utf-8');

    return res.json({
      success: true,
      remainingCount: filtered.length,
    });
  } catch {
    return res.status(500).json({ success: false, error: 'Failed to delete calendar event' });
  }
});

// Sync all booked consultations (Cal.com from inquiries) & meeting follow-ups into calendar
app.post('/api/calendar/sync', (_req: Request, res: Response) => {
  try {
    const inquiries = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    const meetings = JSON.parse(fs.readFileSync(meetingsFile, 'utf-8'));
    let syncedCount = 0;

    for (const inq of inquiries) {
      if (syncCalBookingFromTranscript(inq.briefDescription || '', inq.fullName, inq.id)) {
        syncedCount += 1;
      }
    }

    const currentCalendar = JSON.parse(fs.readFileSync(calendarFile, 'utf-8'));
    for (const mtg of meetings) {
      if (!mtg.nextFollowUpDate || mtg.clientStatus === 'Closed') continue;
      const exists = currentCalendar.some((ev: any) => ev.sourceMeetingId === mtg.id);
      if (!exists) {
        currentCalendar.unshift({
          id: `CAL-MTG-${mtg.nextFollowUpDate.replace(/-/g, '').slice(2)}-${Math.floor(1000 + Math.random() * 9000)}`,
          sourceMeetingId: mtg.id,
          title: `Follow-up: ${mtg.matterTitle}`,
          eventType: 'Client Appointment',
          date: mtg.nextFollowUpDate,
          time: '11:00',
          courtOrVenue: 'Advocate Office · Vishrantwadi, Pune',
          caseNumber: mtg.inquiryId || '',
          clientName: mtg.clientName,
          priority: 'Normal',
          reminderDaysBefore: 1,
          status: 'Upcoming',
          notes: mtg.nextAction || 'Scheduled follow-up from consultation register.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        syncedCount += 1;
      }
    }
    fs.writeFileSync(calendarFile, JSON.stringify(currentCalendar, null, 2), 'utf-8');

    return res.json({
      success: true,
      syncedCount,
      events: currentCalendar,
    });
  } catch {
    return res.status(500).json({ success: false, error: 'Failed to sync consultations to calendar' });
  }
});

// Secure Web Contact Inquiry submission endpoint
app.post('/api/inquiries', rateLimiter, (req: Request, res: Response) => {
  try {
    const {
      fullName,
      phoneNumber,
      email,
      legalService,
      preferredContactMethod,
      briefDescription,
      consentAgreed,
    } = req.body;

    // Strict Validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Please enter a valid full name (minimum 2 characters).' });
    }

    if (!phoneNumber || typeof phoneNumber !== 'string') {
      return res.status(400).json({ success: false, error: 'Please enter a valid phone number.' });
    }

    // Clean phone number (Indian phone format check)
    const cleanedPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid 10-digit Indian mobile number (e.g., 9822488256 or +91 9822488256).',
      });
    }

    if (email && typeof email === 'string' && email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
      }
    }

    if (!legalService || typeof legalService !== 'string') {
      return res.status(400).json({ success: false, error: 'Please select a legal service required.' });
    }

    if (!briefDescription || typeof briefDescription !== 'string' || briefDescription.trim().length < 5) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a brief description of your matter (minimum 5 characters).',
      });
    }

    if (!consentAgreed) {
      return res.status(400).json({
        success: false,
        error: 'You must acknowledge the Bar Council of India informational disclaimer and consent checkbox.',
      });
    }

    // Generate unique inquiry reference code
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const inquiryId = `INQ-NK-${dateStr}-${randomSuffix}`;

    const newInquiry = {
      id: inquiryId,
      createdAt: new Date().toISOString(),
      fullName: fullName.trim(),
      phoneNumber: cleanedPhone,
      email: email ? email.trim() : null,
      legalService: legalService.trim(),
      preferredContactMethod: preferredContactMethod || 'Phone Call',
      briefDescription: briefDescription.trim(),
      source: 'Website Contact Form',
      consentAgreed: true,
      status: 'Pending Review',
    };

    // Store inquiry to JSON file safely
    try {
      const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
      currentData.unshift(newInquiry);
      const prunedData = currentData.slice(0, 100);
      fs.writeFileSync(inquiriesFile, JSON.stringify(prunedData, null, 2), 'utf-8');
    } catch (fsErr) {
      console.error('File write error during inquiry saving', fsErr);
      return res.status(500).json({
        success: false,
        error: 'Unable to persist your inquiry right now. Please try again or call the office directly.',
      });
    }

    return res.status(201).json({
      success: true,
      inquiryId,
      message: 'Your inquiry has been received by Adv. Neelam Kardile’s office. We will contact you via your preferred contact method.',
      preferredContactMethod: newInquiry.preferredContactMethod,
      timestamp: newInquiry.createdAt,
    });
  } catch (err) {
    console.error('Server error handling inquiry');
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your inquiry. Please try calling the office directly.',
    });
  }
});

/**
 * AI Voice Call Intake & Summary Endpoint
 * Converts spoken/transcribed caller query into a structured legal intake summary
 * with category, urgency, checklist, and chamber next steps.
 */
app.post('/api/ai/voice-intake-summary', rateLimiter, async (req: Request, res: Response) => {
  try {
    const { callerQuery, language, callerName, callerPhone, saveInquiry = true } = req.body;

    if (!callerQuery || typeof callerQuery !== 'string' || callerQuery.trim().length < 3) {
      return res.status(400).json({
        success: false,
        error: 'Please provide the caller query transcript (minimum 3 characters).',
      });
    }

    const validLang = language === 'mr' || language === 'hi' ? language : 'en';

    // Generate AI Summary using Gemini / Fallback
    const summaryResult = await generateAIIntakeSummary({
      callerQuery: callerQuery.trim(),
      language: validLang,
      callerName: callerName ? String(callerName).trim() : undefined,
      callerPhone: callerPhone ? String(callerPhone).trim() : undefined,
    });

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const intakeId = `INQ-VOICE-NK-${dateStr}-${randomSuffix}`;

    // Optionally save directly into inquiries log
    if (saveInquiry) {
      const voiceRecord = {
        id: intakeId,
        createdAt: new Date().toISOString(),
        fullName: callerName ? String(callerName).trim() : 'Voice Caller',
        phoneNumber: callerPhone ? String(callerPhone).trim() : 'Provided via Voice',
        legalService: summaryResult.legalCategory,
        preferredContactMethod: 'AI Voice Helpline',
        briefDescription: callerQuery.trim(),
        aiSummary: summaryResult.summary,
        caseTitle: summaryResult.caseTitle,
        urgency: summaryResult.urgency,
        keyFacts: summaryResult.keyFacts,
        checklist: summaryResult.checklist,
        recommendedNextStep: summaryResult.recommendedNextStep,
        language: validLang === 'mr' ? 'Marathi' : validLang === 'hi' ? 'Hindi' : 'English',
        source: 'AI Voice Assistant Call',
        engine: summaryResult.aiEngineUsed,
        consentAgreed: true,
        status: 'Pending Review',
      };

      try {
        const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
        currentData.unshift(voiceRecord);
        const prunedData = currentData.slice(0, 100);
        fs.writeFileSync(inquiriesFile, JSON.stringify(prunedData, null, 2), 'utf-8');
      } catch (fsErr) {
        console.error('File write error during voice inquiry saving', fsErr);
      }
    }

    return res.json({
      success: true,
      intakeId,
      result: summaryResult,
      language: validLang,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating AI voice intake summary:', error);
    return res.status(500).json({
      success: false,
      error: 'An error occurred while generating the AI summary.',
    });
  }
});

/**
 * RETELL AI WEB CALL & WEBHOOK INTEGRATION
 */

// Retell configuration endpoint (returns public key and agent id if configured on server)
app.get('/api/retell/config', (_req: Request, res: Response) => {
  const defaultAgentId = process.env.VITE_RETELL_AGENT_ID || process.env.RETELL_AGENT_ID || '';
  res.json({
    success: true,
    publicKey: process.env.VITE_RETELL_PUBLIC_KEY || process.env.RETELL_PUBLIC_KEY || '',
    agentId: defaultAgentId,
    agentIds: {
      en: defaultAgentId,
      hi: process.env.VITE_RETELL_AGENT_ID_HI || process.env.RETELL_AGENT_ID_HI || '',
      mr: process.env.VITE_RETELL_AGENT_ID_MR || process.env.RETELL_AGENT_ID_MR || '',
    },
    isConfigured: !!(
      (process.env.VITE_RETELL_PUBLIC_KEY || process.env.RETELL_PUBLIC_KEY) &&
      defaultAgentId
    ),
  });
});

// Save completed Retell AI web call into chamber inquiries database
app.post('/api/retell/save-call', rateLimiter, async (req: Request, res: Response) => {
  try {
    const {
      callId,
      callerName,
      callerPhone,
      legalCategory,
      duration,
      transcript,
      utterances,
      dynamicVariables,
    } = req.body;

    const fullTranscript = transcript || (Array.isArray(utterances)
      ? utterances
          .filter((u: any) => u.content)
          .map((u: any) => `${u.role === 'agent' ? 'Advocate AI' : 'Client'}: ${u.content}`)
          .join('\n')
      : 'Retell Web Call completed.');

    // Summarize call with Gemini AI or intelligent legal fallback
    let summaryResult: any = null;
    try {
      summaryResult = await generateAIIntakeSummary({
        callerQuery: fullTranscript,
        language: 'en',
        callerName: callerName ? String(callerName).trim() : undefined,
        callerPhone: callerPhone ? String(callerPhone).trim() : undefined,
      });
    } catch {
      summaryResult = {
        caseTitle: legalCategory ? `${legalCategory} Consultation` : 'Retell Voice Consultation',
        legalCategory: legalCategory || 'General Legal Consultation',
        urgency: 'Medium',
        summary: 'Web call conducted with Retell AI voice agent.',
        keyFacts: ['Conducted live in-browser via Retell AI Web SDK.'],
        checklist: ['Relevant identity proof (Aadhaar/PAN)', 'Prior deeds/documents'],
        recommendedNextStep: 'Schedule formal chamber consultation with Adv. Neelam Kardile.',
        aiEngineUsed: 'Retell AI + Built-in Legal Classifier',
      };
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const inquiryId = `INQ-RETELL-${dateStr}-${randomSuffix}`;

    const cleanCallerName =
      callerName && callerName !== 'Retell Web Caller' && callerName.trim() !== ''
        ? String(callerName).trim()
        : summaryResult.extractedName || 'Retell Web Caller';

    const cleanCallerPhone =
      callerPhone && callerPhone !== 'Browser Voice Call' && callerPhone.trim() !== ''
        ? String(callerPhone).trim()
        : summaryResult.extractedPhone || 'Browser Voice Call';

    const resolvedLanguage =
      dynamicVariables?.preferred_language || summaryResult.detectedLanguage || 'English';

    const newRecord = {
      id: inquiryId,
      createdAt: new Date().toISOString(),
      fullName: cleanCallerName,
      phoneNumber: cleanCallerPhone,
      email: summaryResult.extractedEmail || null,
      legalService: summaryResult.legalCategory || legalCategory || 'Legal Advisory',
      preferredContactMethod: 'Chamber Voice Desk',
      briefDescription: fullTranscript,
      aiSummary: summaryResult.summary,
      caseTitle: summaryResult.caseTitle,
      urgency: summaryResult.urgency,
      keyFacts: summaryResult.keyFacts,
      checklist: summaryResult.checklist,
      recommendedNextStep: summaryResult.recommendedNextStep,
      language: resolvedLanguage,
      source: 'Retell AI Web Call',
      engine: summaryResult.aiEngineUsed || 'Retell AI Web SDK',
      retellCallId: callId,
      callDuration: duration,
      dynamicVariables: dynamicVariables || null,
      consentAgreed: true,
      status: 'Pending Review',
    };

    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    currentData.unshift(newRecord);
    const prunedData = currentData.slice(0, 100);
    fs.writeFileSync(inquiriesFile, JSON.stringify(prunedData, null, 2), 'utf-8');

    // Auto-sync any booked Cal.com consultation in this call to the Calendar
    syncCalBookingFromTranscript(fullTranscript, cleanCallerName, inquiryId);

    return res.status(201).json({
      success: true,
      inquiryId,
      message: 'Retell call saved successfully to chamber dossier.',
      inquiry: newRecord,
    });
  } catch (err) {
    console.error('Error saving Retell web call:', err);
    return res.status(500).json({ success: false, error: 'Failed to save Retell call.' });
  }
});

// Re-analyze an existing inquiry using Gemini AI / smart extractor
app.post('/api/inquiries/:id/reanalyze', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    const index = currentData.findIndex((item: any) => item.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }

    const item = currentData[index];
    const summaryResult = await generateAIIntakeSummary({
      callerQuery: item.briefDescription || '',
      language: item.language === 'Marathi' ? 'mr' : item.language === 'Hindi' ? 'hi' : 'en',
      callerName: item.fullName !== 'Retell Web Caller' ? item.fullName : undefined,
      callerPhone:
        item.phoneNumber !== 'Browser Voice Call' && item.phoneNumber !== 'Browser Web Call'
          ? item.phoneNumber
          : undefined,
    });

    if ((!item.fullName || item.fullName === 'Retell Web Caller' || item.fullName === 'Voice Caller') && summaryResult.extractedName) {
      item.fullName = summaryResult.extractedName;
    }
    if (
      (!item.phoneNumber || item.phoneNumber === 'Browser Voice Call' || item.phoneNumber === 'Browser Web Call' || item.phoneNumber === 'Provided via Voice') &&
      summaryResult.extractedPhone
    ) {
      item.phoneNumber = summaryResult.extractedPhone;
    }
    if (!item.email && summaryResult.extractedEmail) {
      item.email = summaryResult.extractedEmail;
    }
    if (summaryResult.detectedLanguage) {
      item.language = summaryResult.detectedLanguage;
    }

    item.caseTitle = summaryResult.caseTitle || item.caseTitle;
    item.legalService = summaryResult.legalCategory || item.legalService;
    item.urgency = summaryResult.urgency || item.urgency;
    item.aiSummary = summaryResult.summary || item.aiSummary;
    item.keyFacts = summaryResult.keyFacts || item.keyFacts;
    item.checklist = summaryResult.checklist || item.checklist;
    item.recommendedNextStep = summaryResult.recommendedNextStep || item.recommendedNextStep;
    item.engine = summaryResult.aiEngineUsed || item.engine;
    item.updatedAt = new Date().toISOString();

    currentData[index] = item;
    fs.writeFileSync(inquiriesFile, JSON.stringify(currentData, null, 2), 'utf-8');

    return res.json({
      success: true,
      inquiry: item,
    });
  } catch (err) {
    console.error('Error re-analyzing inquiry:', err);
    return res.status(500).json({ success: false, error: 'Failed to re-analyze inquiry' });
  }
});

// Retell AI Post-Call Webhook (receives call_started, call_ended, call_analyzed)
app.post('/api/retell/webhook', async (req: Request, res: Response) => {
  try {
    const event = req.body;
    const eventType = event?.event;
    const callData = event?.call;

    console.log(`[Retell Webhook] Received event: ${eventType} for call: ${callData?.call_id}`);

    if (eventType === 'call_ended' || eventType === 'call_analyzed') {
      const callId = callData?.call_id;
      const transcript = callData?.transcript || '';
      const summary = callData?.call_analysis?.call_summary || '';
      const recordingUrl = callData?.recording_url;

      const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
      const index = currentData.findIndex((item: any) => item.retellCallId === callId);

      if (index !== -1) {
        if (summary) currentData[index].aiSummary = summary;
        if (transcript) currentData[index].briefDescription = transcript;
        if (recordingUrl) currentData[index].recordingUrl = recordingUrl;
        currentData[index].updatedAt = new Date().toISOString();
        fs.writeFileSync(inquiriesFile, JSON.stringify(currentData, null, 2), 'utf-8');
      }
    }

    return res.json({ success: true, received: true });
  } catch (err) {
    console.error('[Retell Webhook Error]:', err);
    return res.status(500).json({ success: false });
  }
});

/**
 * TELEPHONY IVR WEBHOOKS (Twilio / Exotel Compatible)
 */

// Step 1: Telephony Incoming Call Webhook (Plays greeting & gathers digit: 1=English, 2=Hindi, 3=Marathi)
app.all('/api/ivr/incoming', (req: Request, res: Response) => {
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  const baseUrl = `${protocol}://${host}`;

  res.type('text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather numDigits="1" action="${baseUrl}/api/ivr/language" method="POST" timeout="10">
    <Say voice="Polly.Aditi" language="en-IN">Welcome to the legal chamber of Advocate Neelam Kardile, Pune. For English, press 1.</Say>
    <Say voice="Polly.Aditi" language="hi-IN">हिंदी के लिए 2 दबाएं।</Say>
    <Say voice="Polly.Aditi" language="mr-IN">मराठीसाठी 3 दाबा.</Say>
  </Gather>
  <Say voice="Polly.Aditi" language="en-IN">We did not receive any input. Press 1 for English, 2 for Hindi, or 3 for Marathi.</Say>
  <Redirect method="POST">${baseUrl}/api/ivr/incoming</Redirect>
</Response>`);
});

// Step 2: Language Selection Digit Processing Webhook (Prompts caller in chosen language & starts recording)
app.all('/api/ivr/language', (req: Request, res: Response) => {
  const digits = req.body.Digits || req.query.Digits || '1';
  const callerPhone = req.body.From || req.body.Caller || 'Unknown';
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  const baseUrl = `${protocol}://${host}`;

  let lang = 'en';
  let promptText = 'Please state your legal query or requirement after the beep. Press hash when you are finished.';
  let sayLang = 'en-IN';

  if (digits === '2') {
    lang = 'hi';
    promptText = 'कृपया बीप के बाद अपनी कानूनी समस्या या प्रश्न बताएं। समाप्त होने पर हैश दबाएं।';
    sayLang = 'hi-IN';
  } else if (digits === '3') {
    lang = 'mr';
    promptText = 'कृपया बीप नंतर आपली कायदेशीर समस्या किंवा प्रश्न सांगा. पूर्ण झाल्यावर हॅश दाबा.';
    sayLang = 'mr-IN';
  }

  res.type('text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="${sayLang}">${promptText}</Say>
  <Record 
    action="${baseUrl}/api/ivr/process-recording?lang=${lang}&amp;phone=${encodeURIComponent(callerPhone)}" 
    method="POST" 
    maxLength="120" 
    finishOnKey="#" 
    transcribe="true" 
    transcribeCallback="${baseUrl}/api/ivr/transcribe-callback"
    playBeep="true"
  />
  <Say voice="Polly.Aditi" language="${sayLang}">Thank you. Goodbye.</Say>
</Response>`);
});

// Step 3: IVR Recording & Summary Webhook
app.all('/api/ivr/process-recording', async (req: Request, res: Response) => {
  const lang = (req.query.lang as string) || (req.body.lang as string) || 'en';
  const callerPhone = (req.query.phone as string) || req.body.From || req.body.Caller || 'Telephony Caller';
  const recordingUrl = req.body.RecordingUrl || '';
  const transcriptionText = req.body.TranscriptionText || req.body.SpeechResult || '';

  const callerQueryText = transcriptionText.trim().length > 0 
    ? transcriptionText 
    : `Caller left a voice recording: ${recordingUrl || 'Audio available at telephony portal'}. Legal consultation request received via automated IVR.`;

  const validLang = lang === 'mr' || lang === 'hi' ? lang : 'en';

  const summaryResult = await generateAIIntakeSummary({
    callerQuery: callerQueryText,
    language: validLang,
    callerPhone,
  });

  // Save to inquiries
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const intakeId = `INQ-IVR-NK-${dateStr}-${randomSuffix}`;

  const ivrRecord = {
    id: intakeId,
    createdAt: new Date().toISOString(),
    fullName: `Phone Caller (${callerPhone})`,
    phoneNumber: callerPhone,
    legalService: summaryResult.legalCategory,
    preferredContactMethod: 'Telephony IVR Call',
    briefDescription: callerQueryText,
    aiSummary: summaryResult.summary,
    recordingUrl: recordingUrl || null,
    caseTitle: summaryResult.caseTitle,
    urgency: summaryResult.urgency,
    keyFacts: summaryResult.keyFacts,
    checklist: summaryResult.checklist,
    recommendedNextStep: summaryResult.recommendedNextStep,
    language: validLang === 'mr' ? 'Marathi' : validLang === 'hi' ? 'Hindi' : 'English',
    source: 'Telephony IVR (Twilio / Exotel)',
    engine: summaryResult.aiEngineUsed,
    consentAgreed: true,
    status: 'Pending Review',
  };

  try {
    const currentData = JSON.parse(fs.readFileSync(inquiriesFile, 'utf-8'));
    currentData.unshift(ivrRecord);
    fs.writeFileSync(inquiriesFile, JSON.stringify(currentData.slice(0, 100), null, 2), 'utf-8');
  } catch (fsErr) {
    console.error('File write error during IVR inquiry saving', fsErr);
  }

  const closingRemark = summaryResult.receptionistClosingRemark;
  const sayLang = validLang === 'mr' ? 'mr-IN' : validLang === 'hi' ? 'hi-IN' : 'en-IN';

  res.type('text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="${sayLang}">${closingRemark}</Say>
  <Hangup />
</Response>`);
});

// Documentation for Telephony IVR configuration
app.get('/api/ivr/docs', (_req: Request, res: Response) => {
  res.json({
    feature: 'Adv. Neelam Kardile – Multilingual Telephonic & Web AI Voice Intake System',
    supportedLanguages: ['English (1)', 'Hindi (2)', 'Marathi (3)'],
    webhookEndpoints: {
      incomingCallWebhook: '/api/ivr/incoming',
      languageSelectionWebhook: '/api/ivr/language',
      recordingAndSummaryWebhook: '/api/ivr/process-recording',
    },
    setupInstructions: {
      twilio: 'Set your Twilio Phone Number Voice Webhook URL to: [APP_URL]/api/ivr/incoming with HTTP POST.',
      exotel: 'In Exotel App Bazaar, add a Greeting applet -> IVR Menu (1: English, 2: Hindi, 3: Marathi) -> Passthru webhook to [APP_URL]/api/ivr/incoming.',
    },
    webAssistantApi: {
      endpoint: '/api/ai/voice-intake-summary',
      method: 'POST',
      body: {
        callerQuery: 'Caller spoken query transcript',
        language: 'en | hi | mr',
        callerName: 'Optional caller name',
        callerPhone: 'Optional 10-digit Indian phone number',
        saveInquiry: true,
      },
    },
  });
});

// Configure Vite integration for dev and static build for production
async function start() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Advocate Office Server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  start();
}

export default app;
