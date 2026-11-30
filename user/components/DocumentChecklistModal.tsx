import React from 'react';
import { X, FileText, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { LegalServiceItem } from '@/shared/types';
import { Link } from 'react-router-dom';

interface DocumentChecklistModalProps {
  service: LegalServiceItem | null;
  onClose: () => void;
  onSelectForInquiry?: (serviceTitle: string) => void;
}

export const DocumentChecklistModal: React.FC<DocumentChecklistModalProps> = ({
  service,
  onClose,
  onSelectForInquiry,
}) => {
  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#0A192F] px-6 py-4 flex items-center justify-between text-white border-b border-amber-600/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-amber-400 font-medium">Document Scrutiny Checklist</span>
              <h2 id="checklist-modal-title" className="text-base font-semibold leading-tight text-white">
                {service.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close document checklist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-sm text-slate-700">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Recommended Documents to Carry / Prepare
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              To expedite consultation and drafting at the Vishrantwadi office, please keep digital or photocopy sets of the following:
            </p>

            <div className="space-y-2">
              {service.recommendedDocuments.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5 text-xs text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Scope of Legal Scrutiny
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {service.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5"></span>
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer Note */}
          <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg flex items-start gap-2 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              Requirements may vary depending on property location (e.g. PMC / PCMC / PMRDA jurisdictions), transaction type, or specific lineage details. A personalized assessment is conducted during your consultation.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-100 transition-colors"
          >
            Close
          </button>

          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            onClick={() => {
              if (onSelectForInquiry) onSelectForInquiry(service.title);
              onClose();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0A192F] hover:bg-[#102A4C] text-white text-xs font-medium rounded-lg transition-colors shadow-xs"
          >
            <span>Inquire Regarding This Service</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
};
