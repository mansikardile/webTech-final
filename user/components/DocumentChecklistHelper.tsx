import React, { useState } from 'react';
import { ClipboardList, Check, Copy, CheckCheck, FileText, Sparkles } from 'lucide-react';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

interface ChecklistPreset {
  id: string;
  name: string;
  description: string;
  items: string[];
}

const PRESETS: ChecklistPreset[] = [
  {
    id: 'property-purchase',
    name: 'Property Purchase Due Diligence (Flat / Plot)',
    description: 'Documents needed for title verification & chain of ownership search in Pune.',
    items: [
      'Latest 7/12 Extract (Satbara) or City Survey Property Card (Malmatta Patrak)',
      'Index II (Suchi 2) of all prior registered deeds and conveyances',
      'Sanctioned Building Plan & Commencement Certificate (CC)',
      'Development Agreement and Power of Attorney (if purchased from builder)',
      'Up-to-date Property Tax receipts paid to PMC / PCMC / Gram Panchayat',
      'Society No Objection Certificate (NOC) and Allotment Letter (if resale flat)',
      'Copy of draft Agreement for Sale or term sheet agreed with seller',
    ],
  },
  {
    id: 'rent-agreement',
    name: 'Online Rent Agreement (Leave & License e-Registration)',
    description: 'Documents required for biometric e-registration in Maharashtra.',
    items: [
      'Original Aadhaar Card and PAN Card of the Licensor (Owner)',
      'Original Aadhaar Card and PAN Card of the Licensee (Tenant)',
      'Aadhaar Cards of two independent adult witnesses (not family members)',
      'Electricity Bill or latest Municipal Property Tax bill of the rental flat',
      'Agreed monthly rent amount, refundable deposit, and lock-in period details',
    ],
  },
  {
    id: 'sale-deed',
    name: 'Final Sale Deed (Kharedikhat) Execution',
    description: 'Mandatory items for final execution at Sub-Registrar Office in Pune.',
    items: [
      'Prior executed & registered Agreement for Sale (if applicable)',
      'All original prior chain title deeds from seller for physical handover',
      'TDS payment receipt (Form 26QB challan if property value exceeds ₹50 Lakhs)',
      'All payment proofs (cheque numbers, RTGS/NEFT transaction UTR numbers)',
      'Original PAN & Aadhaar cards of both Buyer and Seller + 2 witnesses',
    ],
  },
  {
    id: 'will-drafting',
    name: 'Will & Testamentary Planning',
    description: 'Information and documents required for drafting a clear testamentary instrument.',
    items: [
      'Complete schedule of self-acquired movable assets (bank accounts, shares, policies)',
      'Full details and ownership documents of immovable properties (flats, lands)',
      'Full legal names, ages, and addresses of designated beneficiaries',
      'Name and contact details of chosen Executor and alternate Executor',
      'Medical fitness certificate from a registered physician (recommended for senior testators)',
    ],
  },
];

export const DocumentChecklistHelper: React.FC = () => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].checklist;
  const [activePresetId, setActivePresetId] = useState<string>('property-purchase');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const activePreset = PRESETS.find((p) => p.id === activePresetId) || PRESETS[0];

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [`${activePresetId}-${item}`]: !prev[`${activePresetId}-${item}`],
    }));
  };

  const handleCopyList = () => {
    const text = `Document Checklist for ${activePreset.name} (Adv. Neelam Kardile - Advocate Office, Pune):\n\n` +
      activePreset.items.map((item, idx) => `${idx + 1}. [ ] ${item}`).join('\n') +
      `\n\nOffice Address: Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune. Tel: +91 9822488256`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>{t.badge}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-600" />
            <span>{t.heading}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Select your matter to view and check off the documents to organize before your consultation in Vishrantwadi.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyList}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
        >
          {copied ? (
            <>
              <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">Copied to Clipboard</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-600" />
              <span>Copy Document List</span>
            </>
          )}
        </button>
      </div>

      {/* Preset selector buttons (Segmented control) */}
      <div className="mt-6 flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-lg">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => setActivePresetId(preset.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activePresetId === preset.id
                ? 'bg-white text-[#0A192F] shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {preset.name}
          </button>
        ))}
      </div>

      {/* Checklist items */}
      <div className="mt-6 space-y-2.5">
        <div className="text-xs text-slate-500 flex items-center justify-between pb-1">
          <span>{activePreset.description}</span>
          <span className="font-mono text-[11px] text-slate-400">
            {activePreset.items.filter((item) => checkedItems[`${activePresetId}-${item}`]).length} / {activePreset.items.length} Ready
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {activePreset.items.map((item, idx) => {
            const isChecked = !!checkedItems[`${activePresetId}-${item}`];
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(item)}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 text-xs select-none ${
                  isChecked
                    ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50/60 border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[2.5]" />}
                </div>
                <span className={`leading-relaxed ${isChecked ? 'line-through text-slate-500' : ''}`}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
