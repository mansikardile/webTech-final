# Advocate Office Web Application — Architecture & Run Instructions

## 📁 Root Folder Architecture

The project has dedicated **root-level directories** visible directly in the File Explorer:

```text
adv.-neelam-kardile-–-advocate-office,-pune/
│
├── 🛡️ admin/                         # ADVOCATE ADMIN PORTAL (Private)
│   ├── AdminApp.tsx                  # Admin application container & routing
│   ├── pages/
│   │   └── AdminPage.tsx             # Real-time case dossier & inquiry management
│   └── components/                   # Admin UI widgets
│
├── 👥 user/                          # CLIENT / USER PORTAL (Public)
│   ├── UserApp.tsx                   # Client website container & routing
│   ├── pages/
│   │   ├── HomePage.tsx              # Practice showcase & chamber bio
│   │   ├── AboutPage.tsx             # Advocate profile & credentials
│   │   ├── ServicesPage.tsx          # 20+ specialized legal practice areas
│   │   ├── ContactPage.tsx           # Consultation scheduler & office map
│   │   ├── FAQPage.tsx               # Frequently asked legal questions
│   │   ├── PrivacyAndDisclaimerPage.tsx
│   │   └── NotFoundPage.tsx
│   └── components/
│       ├── Navbar.tsx                # Client navigation bar
│       ├── Hero.tsx                  # Chamber hero & advocate portrait
│       ├── AboutSection.tsx          # Credentials & BCI compliance
│       ├── VoiceCallModal.tsx        # Multilingual voice consultation intake
│       ├── VoiceCallFloatingTrigger.tsx # Floating voice intake launcher
│       ├── ContactForm.tsx           # Structured legal inquiry form
│       ├── DocumentChecklistHelper.tsx # Document readiness helper
│       └── Footer.tsx                # Statutory disclaimers & contact info
│
├── 📦 shared/                        # Shared assets & utilities
│   ├── data/                         # Practice datasets (services, FAQs)
│   ├── types/                        # TypeScript interfaces
│   ├── utils/                        # Audio effects & speech recognition helpers
│   ├── aiIntakeService.ts            # Gemini AI legal intake & dossier engine
│   └── index.css                     # Design system styles & tokens
│
├── 💾 data/
│   └── inquiries.json                # Persistent legal inquiries database
│
├── 🖼️ public/
│   └── images/
│       ├── advocate_neelam_kardile.jpg   # High-resolution advocate portrait
│       └── law_library_atmosphere.jpg    # Legal chamber atmosphere image
│
├── ⚙️ src/
│   ├── App.tsx                       # Master router mounting /admin & /user
│   ├── main.tsx                      # Vite React entry point
│   └── index.css                     # Global styles
│
├── server.ts                         # Express API backend + Vite server
├── package.json                      # Dependencies & execution scripts
└── RUN_INSTRUCTIONS.md               # This manual
```

---

## 🚀 How to Run the Application

### 1. Install Dependencies (First time only)
```bash
npm install
```

### 2. Start the Server
Run the full-stack development environment (Backend API + Frontend):
```bash
npm run dev
# or
npx tsx server.ts
```

The server will start on port **3000**:
```
Advocate Office Server running on http://0.0.0.0:3000
```

---

## 🌐 Portal Access URLs

| Application | URL | Description |
| :--- | :--- | :--- |
| **Client / User Portal** | [http://localhost:3000](http://localhost:3000) | Public website for clients to explore legal services, schedule appointments, and submit voice inquiries in **English, हिन्दी, or मराठी**. |
| **Advocate Admin Portal** | [http://localhost:3000/admin](http://localhost:3000/admin) | Private chamber dashboard for Adv. Neelam Kardile to inspect incoming inquiries, review AI summaries, listen to audio recordings, and update status. |

---

## 🔄 Real-Time Client-to-Admin Synchronization
1. When a client submits an inquiry through the web form or completes a call on the **Voice Intake Line**:
   - Spoken queries (Marathi, Hindi, or English) are transcribed.
   - An AI legal brief is generated (Case Title, Urgency, Key Facts, Document Checklist).
   - The brief is saved directly into `data/inquiries.json`.
2. The **Admin Portal** (`/admin`) polls every 3.5 seconds and immediately updates with sound alert and arrival banner.
3. The advocate can click **Call**, **WhatsApp**, or change the status (**Pending Review**, **Contacted**, **Consultation Scheduled**, **Resolved**).

---

## 🎙️ Retell AI WebRTC Voice Bot Integration

The homepage features a live in-browser voice bot powered by **Retell AI Web SDK** (`retell-client-js-sdk`):

### 1. Configuration:
You can configure Retell AI in either of two ways:
- **In [.env](file:///d:/vit/ty-sem1/wt/cp/adv.-neelam-kardile-–-advocate-office,-pune/.env)**:
  ```env
  VITE_RETELL_PUBLIC_KEY="public_key_YOUR_KEY"
  VITE_RETELL_AGENT_ID="agent_YOUR_AGENT_ID"
  ```
- **Directly in the Web Interface**:
  - Open [http://localhost:3000/#retell-voice-agent](http://localhost:3000/#retell-voice-agent)
  - Click the **Settings (gear icon)** button on the Retell Voice Bot card.
  - Paste your **Public Key** and **Agent ID** and click **Save Configuration** (persisted in browser `localStorage`).

### 2. Whitelist Domain in Retell Dashboard:
- In your **Retell AI Dashboard** → **API Keys** → **Allowed Domains**:
  - Add `localhost` or `localhost:3000` (and your production domain if deploying).

### 3. Features Included:
- **WebRTC Browser Calling**: Direct microphone-to-agent connection without phone numbers.
- **Dynamic Variables**: Injects caller name, phone, and selected practice area into the agent prompt before connecting.
- **Live Visualizer & Equalizer**: Real-time RMS audio visualization orb and wavebars via `onAudio` Float32Array sampling.
- **Real-Time Live Transcript**: Streams utterances as `Advocate AI Receptionist` and `Client`.
- **In-Call Controls**: Microphone mute/unmute (`call.mute()`, `call.unmute()`), audio restart, and graceful end call.
- **Chamber Synchronization**: When a call ends, the transcript and intake summary automatically save to `data/inquiries.json` and appear in real-time in the **Advocate Admin Portal** (`/admin`).

---

## ⚙️ Production Build
```bash
npm run build
npm start
```
