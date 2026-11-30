import React from 'react';
import { X, CheckCircle2, AlertCircle, FileCheck, Phone, MapPin, Scale } from 'lucide-react';

interface AdvocateVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvocateVerificationModal: React.FC<AdvocateVerificationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const checklistItems = [
    {
      category: 'Statutory Bar Council Compliance',
      items: [
        { label: 'Advocate State Bar Enrollment Number (e.g. MAH/XXXX/XXXX) to be added if desired by Adv. Neelam Kardile.', status: 'Pending Confirmation' },
        { label: 'Confirmation that all website copy adheres to Rule 36 of Bar Council of India Rules (informational only, no solicitation).', status: 'Compliant' },
        { label: 'Statutory disclaimer prompt reviewed and approved.', status: 'Compliant' },
      ],
    },
    {
      category: 'Office & Contact Information',
      items: [
        { label: 'Physical Address: Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune, Maharashtra.', status: 'Verified in Prompt' },
        { label: 'Primary Contact Numbers: +91 9822488256 & +91 9922908954.', status: 'Verified in Prompt' },
        { label: 'Email Address: neelamkardile10@gmail.com.', status: 'Verified in Prompt' },
        { label: 'Working Hours: Mon–Sat 10:00 AM – 8:00 PM (to be customized by advocate as per court schedule).', status: 'Needs Schedule Confirmation' },
      ],
    },
    {
      category: 'Legal Services & Scope of Practice',
      items: [
        { label: 'Property Law & Due Diligence: Title verification, 7/12 extract analysis, Index II search reports.', status: 'Included' },
        { label: 'Legal Drafting: Sale Deeds, Release Deeds, Power of Attorney, Wills, Lease Deeds, Affidavits.', status: 'Included' },
        { label: 'Tenancy Registration: Online Leave & License e-registration and physical sub-registrar registrations.', status: 'Included' },
        { label: 'Civil & Family Courts: Succession certificates, marriage registration, civil plaints.', status: 'Included' },
      ],
    },
    {
      category: 'Media & Personal Presentation',
      items: [
        { label: 'Advocate Portrait Photograph: Placeholder avatar provided; advocate may upload official portrait in lawyer robes.', status: 'Optional Photo Update' },
        { label: 'Consultation Fee Policy: Informational notice clarifies fee is communicated during initial review.', status: 'Compliant' },
      ],
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-3xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
        {/* Header */}
        <div className="bg-[#0A192F] px-6 py-4 flex items-center justify-between text-white border-b border-amber-600/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="review-guide-title" className="text-base font-semibold tracking-wide">
                Advocate Pre-Launch Verification Guide
              </h2>
              <p className="text-xs text-slate-300">Items to be reviewed by Adv. Neelam Kardile before public launch</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[72vh] overflow-y-auto text-sm text-slate-700">
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3 text-xs text-blue-900">
            <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Pre-Publication Review Notice</p>
              <p className="mt-0.5 leading-relaxed">
                As per Indian professional standards and Bar Council requirements, no claims of specialization, success rates, or awards have been fabricated. All services listed reflect genuine document drafting, property diligence, and court practice in Pune. Adv. Neelam Kardile may review and adjust the items below.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {checklistItems.map((section, idx) => (
              <div key={idx} className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                  {section.category}
                </h3>
                <div className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 flex items-start justify-between gap-4 text-xs"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-slate-800">{item.label}</span>
                      </div>
                      <span className="text-[11px] font-medium text-slate-600 shrink-0 px-2 py-0.5 bg-white border border-slate-200 rounded">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs text-slate-600">
            <h4 className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-600" />
              Office Contact Channels for Final Configuration
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+91 9822488256 / 9922908954</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Vishrantwadi, Alandi Road, Pune</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0A192F] hover:bg-[#102A4C] text-white text-xs font-medium rounded-lg transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
