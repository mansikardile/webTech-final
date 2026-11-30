import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Scale, Lock, FileText, AlertTriangle } from 'lucide-react';

export const PrivacyAndDisclaimerPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0A192F] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-slate-500">/</span>
            <span>Legal Disclaimer & Privacy Notice</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Legal Disclaimers & Privacy Notice
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Statutory compliance declarations under the Bar Council of India Rules and information handling policies for Adv. Neelam Kardile’s office.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Section 1: Bar Council of India Statutory Disclaimer */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-slate-900">
                1. Bar Council of India Statutory Disclaimer (Rule 36)
              </h2>
              <p className="text-xs text-slate-500">
                Compliance with Bar Council of India Rules under the Advocates Act, 1961
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              As per the rules framed by the Bar Council of India, advocates are strictly prohibited from soliciting work, advertising, or canvassing for professional briefs, directly or indirectly. By accessing this website (advocateneelamkardile.in), you acknowledge and agree that:
            </p>

            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>No Solicitation:</strong> There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from Adv. Neelam Kardile or her associates to solicit work through this website.
              </li>
              <li>
                <strong>Informational Purpose Only:</strong> The visitor seeks information relating to Adv. Neelam Kardile solely for their own information and personal knowledge.
              </li>
              <li>
                <strong>No Legal Advice:</strong> The information provided on this website is for general informational and orientation purposes only. It should not be construed, interpreted, or relied upon as legal advice.
              </li>
              <li>
                <strong>No Advocate-Client Relationship:</strong> Any transmission, receipt, or use of this website, or submission of contact inquiry forms, does not create or constitute an advocate-client relationship. A professional relationship is formally established only upon mutual agreement, conflict verification, and formal engagement.
              </li>
              <li>
                <strong>Limitation of Liability:</strong> The office of Adv. Neelam Kardile is not liable for any consequence of any action taken by the user relying on material or information provided on this website. Users must seek formal, independent legal counsel for specific legal issues.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 2: Privacy Policy & Inquiries Handling */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-slate-900">
                2. Privacy Notice & Client Inquiry Data Handling
              </h2>
              <p className="text-xs text-slate-500">
                How contact inquiries and communication records are managed
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              Adv. Neelam Kardile’s office respects the privacy of prospective clients. This policy explains how we handle inquiries submitted through our website:
            </p>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Information Collected</strong>
                When you submit an inquiry through our contact form, we collect your name, phone number, optional email address, required legal service category, preferred contact method, and a brief summary of your matter.
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Purpose of Collection</strong>
                Information collected is used strictly to respond to your specific query, verify scheduling availability, and coordinate consultation appointments at our Vishrantwadi office or by phone.
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">No Commercial Sharing or Resale</strong>
                We do not sell, rent, lease, or commercialize your personal information or contact details to third parties, advertisers, or lead brokers under any circumstances.
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Sensitive Information Advisory</strong>
                Public electronic contact forms are not encrypted document delivery channels. Visitors are expressly advised NOT to transmit sensitive banking PINs, court deposition secrets, or urgent judicial stay applications via web forms.
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Office Contact for Privacy Queries */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-3 shadow-xs text-xs text-slate-600">
          <h2 className="text-sm font-semibold text-slate-900">
            3. Questions Regarding Policies or Legal Verification
          </h2>
          <p>
            If you have questions regarding this website or wish to verify information, please contact:
          </p>
          <address className="not-italic text-slate-700 space-y-1 font-mono text-xs pt-1">
            <p className="font-sans font-semibold text-slate-900">Adv. Neelam Kardile – Advocate Office</p>
            <p className="font-sans">Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune, Maharashtra, India.</p>
            <p>Telephone: +91 9822488256 / +91 9922908954</p>
            <p>Email: neelamkardile10@gmail.com</p>
          </address>
        </section>
      </div>
    </div>
  );
};
