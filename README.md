# Professional Website for Adv. Neelam Kardile – Advocate Office, Pune

A modern, responsive, trustworthy, and Bar Council of India–compliant website for the advocate office of **Adv. Neelam Kardile**, situated in Vishrantwadi, Pune, Maharashtra, India.

---

## 1. Practice & Office Overview

- **Advocate:** Adv. Neelam Kardile
- **Chamber Address:** Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune, Maharashtra 411015, India
- **Contact Numbers:** +91 9822488256 / +91 9922908954
- **Email:** neelamkardile10@gmail.com
- **Jurisdictions:** Pune District Courts, Shivaji Nagar, Sub-Registrar Offices (Pune & PCMC), Cooperative Housing & Tenancy Tribunals

---

## 2. Key Architecture & Technology Stack

- **Frontend:** React 19 (SPA) with TypeScript
- **Styling:** Tailwind CSS v4 with custom legal corporate color palette (Navy Blue `#0A192F`, White, Subtle Gold/Amber `#D97706` / `#F59E0B`)
- **Typography:** *Cormorant Garamond* (headings/display) paired with *Plus Jakarta Sans* (body/controls)
- **Icons:** Lucide React
- **Routing:** React Router v7 (`/`, `/about`, `/services`, `/contact`, `/faq`, `/disclaimer-privacy`)
- **Backend API:** Node.js + Express (`server.ts`) with Vite middleware mounted in dev mode
- **Inquiry Processing:** Secure `POST /api/inquiries` endpoint with validation, rate-limiting, reference ID generation, and disk storage (`data/inquiries.json`)
- **SEO & Compliance:** Schema.org `LegalService` JSON-LD structured data, OpenGraph tags, sitemap, robots.txt, and Bar Council of India Rule 36 statutory disclaimer

---

## 3. Legal Practice Services

1. **Property Law and Due Diligence**
   - Property Legal Consultation & Due Diligence
   - Property Title Verification (Chain of title analysis)
   - Title Search Reports (Search across Pune Sub-Registrar offices)
2. **Legal Drafting and Documentation**
   - Custom Legal Document Drafting & Scrutiny
   - Sale Deeds (*Kharedikhat*)
   - Transfer Deeds (Gift Deeds, Release Deeds, Relinquishment Deeds)
   - Agreements for Sale (*Banakhat / Isarpatra*)
   - Power of Attorney (General & Special PoA)
   - Commercial & Long-Term Lease Deeds
   - Wills & Testamentary Planning (*Mrutyupatra*)
   - Partnership Deeds & Commercial MOUs
   - Sworn Affidavits, Indemnities & Undertakings
3. **Property Registration and Tenancy**
   - Online Rent Agreements (Leave & License Biometric e-Registration)
   - Physical Registered Rent Agreements (Sub-Registrar Office execution)
   - Notices of Intimation (Equitable Mortgage / Bank Loan compliance)
4. **Civil and Family Matters**
   - Civil Court Matters & Injunction Applications (Shivaji Nagar Courts)
   - Family Court Matters & Matrimonial Counseling
   - Succession Certificates & Legal Heirship Petitions
   - Government Marriage Registration Certificates
5. **Legal Consultation and Advisory**
   - Legal Documentation & Agreement Review
   - Comprehensive Confidential Legal Consultation
   - Housing Society (CHSL) Bye-Law & Business Advisory

---

## 4. Local Installation & Development

### Prerequisites
- Node.js (v18 or v20+ recommended)
- npm (v9+)

### Steps
```bash
# 1. Clone the repository
git clone <repo-url>
cd advocate-neelam-kardile-pune

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Start full-stack development server
npm run dev
```

The application runs on `http://localhost:3000` with the Express API and Vite frontend unified.

---

## 5. Build & Production Deployment

### Building for Production
```bash
npm run build
```
This generates the optimized production bundle inside `dist/`.

### Deployment Options

#### Option A: Unified Full-Stack on Render / Railway / Cloud Run
1. Set the build command: `npm run build`
2. Set the start command: `npm run start` (runs `tsx server.ts` which serves static files from `dist/` and handles `/api/inquiries`)
3. Set environment variable: `NODE_ENV=production`

#### Option B: Frontend on Vercel
1. Framework preset: **Vite**
2. Root directory: `./`
3. Build command: `npm run build`
4. Output directory: `dist`

---

## 6. Pre-Launch Verification Guide for Adv. Neelam Kardile

Before public launch, the following items must be confirmed by the advocate:

1. **State Bar Council Enrollment Number:** Confirm whether to publish the Bar Council of Maharashtra & Goa registration number (e.g. `MAH/XXXX/XXXX`) in the public header/footer.
2. **Chamber Working Hours:** Verify standard office hours (currently configured as `Mon–Sat: 10:00 AM – 8:00 PM; Sunday by prior appointment`).
3. **Official Photograph:** Replace the avatar illustration with an approved portrait in formal advocate attire (black coat and white collar bands).
4. **Consultation Policy:** Confirm consultation booking policies and appointment scheduling channels.
5. **Bar Council Rule 36 Compliance:** Confirm the wording of the non-solicitation disclaimer banner and modal.
