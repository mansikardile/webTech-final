import React, { useState, useEffect } from 'react';
import { Scale, ShieldAlert, Check } from 'lucide-react';

interface BarCouncilDisclaimerModalProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

export const BarCouncilDisclaimerModal: React.FC<BarCouncilDisclaimerModalProps> = ({
  forceOpen = false,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return;
    }
    const hasAcknowledged = localStorage.getItem('bci_disclaimer_accepted_v1');
    if (!hasAcknowledged) {
      setIsOpen(true);
    }
  }, [forceOpen]);

  const handleAccept = () => {
    localStorage.setItem('bci_disclaimer_accepted_v1', 'true');
    setIsOpen(false);
    if (onClose) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
        {/* Header bar */}
        <div className="bg-[#0A192F] px-6 py-4 flex items-center justify-between text-white border-b border-amber-600/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 id="disclaimer-title" className="text-base font-semibold tracking-wide">
                Bar Council of India Disclaimer
              </h2>
              <p className="text-xs text-slate-300">Statutory Notice under Bar Council Rules</p>
            </div>
          </div>
          <ShieldAlert className="w-5 h-5 text-amber-400" />
        </div>

        {/* Content body */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-sm text-slate-600 leading-relaxed">
          <p className="font-medium text-slate-800">
            As per the rules framed by the Bar Council of India, advocates are strictly prohibited from soliciting work, advertising, or canvassing for professional engagements in any form.
          </p>

          <p>
            By clicking <strong>“Acknowledge & Proceed”</strong>, the visitor acknowledges and confirms the following:
          </p>

          <ul className="space-y-2 list-disc pl-5 text-xs text-slate-600">
            <li>
              There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from <strong>Adv. Neelam Kardile</strong> or any member of her office to solicit any work through this website.
            </li>
            <li>
              The visitor desires to obtain general information about Adv. Neelam Kardile’s legal office in Vishrantwadi, Pune, solely for their own information and personal knowledge.
            </li>
            <li>
              The information provided on this website is made available purely at the request of the visitor for informational purposes only. It should not be construed, interpreted, or relied upon as legal advice.
            </li>
            <li>
              Any transmission, receipt, or use of this website does not create or constitute an advocate-client relationship between Adv. Neelam Kardile and the user.
            </li>
            <li>
              The office is not liable for any consequence of any action taken by the user relying on material or information provided on this website. For specific legal issues, independent professional consultation is strongly advised.
            </li>
          </ul>

          <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200/60 text-xs text-amber-900">
            <strong>Confidentiality Notice:</strong> Please do not transmit sensitive personal documents, court evidence, or confidential matter details through electronic public contact forms.
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-500">Office of Adv. Neelam Kardile · Vishrantwadi, Pune</span>
          <button
            type="button"
            onClick={handleAccept}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0A192F] hover:bg-[#102A4C] text-white text-sm font-medium rounded-lg shadow-xs transition-colors"
          >
            <Check className="w-4 h-4 text-amber-400" />
            <span>Acknowledge & Proceed</span>
          </button>
        </div>
      </div>
    </div>
  );
};
