import React from 'react';
import { Scale, MapPin, Phone, Mail, Clock, CheckCircle2, Shield, FileCheck, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-[#0A192F] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-slate-500">/</span>
            <span>About the Advocate</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Adv. Neelam Kardile – Legal Profile
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Independent advocate practice based in Vishrantwadi, Pune, committed to diligent property scrutiny, precision legal drafting, and client-centered counsel.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
        {/* Main Grid: Portrait Card + Detailed Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Portrait & Official Profile Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              {/* Authentic Advocate Portrait */}
              <div className="rounded-xl overflow-hidden aspect-4/5 bg-slate-900 border border-slate-200 relative shadow-sm">
                <img
                  src="/images/advocate_neelam_kardile.jpg"
                  alt="Adv. Neelam Kardile - Advocate Office Pune"
                  className="w-full h-full object-cover object-top"
                />
                
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent text-white">
                  <h2 className="text-lg font-serif font-bold text-white">
                    Adv. Neelam Kardile
                  </h2>
                  <p className="text-xs text-amber-400 font-medium">
                    B.A. LL.B. · Advocate High Court & District Courts
                  </p>
                  <p className="text-[11px] text-slate-300 font-mono mt-1">
                    Bar Council of Maharashtra & Goa
                  </p>
                </div>
              </div>

              {/* Fast Facts Card */}
              <div className="space-y-3 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Chamber Address</span>
                    <span className="text-slate-600">
                      Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Consultation Timings</span>
                    <span className="text-slate-600">
                      Mon–Sat: 10:00 AM – 8:00 PM (By prior appointment)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Office Contact</span>
                    <span className="font-mono text-slate-600">+91 9822488256 / 9922908954</span>
                  </div>
                </div>
              </div>

              {/* CTA button */}
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A192F] hover:bg-[#102A4C] text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
              >
                <span>Request Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </Link>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Professional Profile</span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 mt-1">
                  Adv. Neelam Kardile
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Advocate, Vishrantwadi, Pune (Maharashtra)
                </p>
              </div>

              <p>
                <strong>Adv. Neelam Kardile</strong> is a legal practitioner enrolled with the Bar Council of Maharashtra & Goa, serving individuals, property buyers, families, housing societies, and enterprises across Pune and neighboring regions.
              </p>

              <p>
                Her office in Vishrantwadi, conveniently situated along Alandi Road near JJ Complex, handles a diverse range of legal documentation, property law scrutiny, tenancy registrations, and court assistance. By focusing on preventive legal counsel—ensuring that transactions, titles, and contracts are thoroughly examined before execution—her practice helps clients avoid expensive, stressful litigations.
              </p>

              <h4 className="text-base font-serif font-bold text-slate-900 pt-2 border-t border-slate-100">
                Approach to Client Communication & Legal Assistance
              </h4>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <strong className="text-slate-900 block mb-1">1. Plain-Language Legal Counsel</strong>
                  Indian legal documents often contain complex colonial and archaic phrases. Adv. Neelam Kardile takes time to explain every deed clause, encumbrance report, and limitation timeline in straightforward terms (in English and Marathi) so clients understand the practical consequences of what they sign.
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <strong className="text-slate-900 block mb-1">2. Systematic Document Due Diligence</strong>
                  Real estate in Pune and Maharashtra involves multi-tiered statutory records: 7/12 extracts, mutation entries (Ferfar), Index II, PMC / PCMC town planning plans, and society bye-laws. The office systematically verifies these records to uncover any latent disputes or non-agricultural permissions before money changes hands.
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <strong className="text-slate-900 block mb-1">3. Strict Confidentiality & Ethical Duty</strong>
                  Every client consultation is treated with total professional confidence. The office upholds the highest ethical standards of the Bar Council of India, maintaining impartiality, objective case evaluation, and zero tolerance for misleading promises.
                </div>
              </div>

              <div className="p-4 bg-amber-50/80 border border-amber-200/80 rounded-lg text-xs text-amber-900">
                <p className="font-semibold mb-1">Bar Council Compliance Notice</p>
                <p>
                  In accordance with Rule 36 of the Bar Council of India Rules, this profile contains only factual and verified information regarding the advocate’s chamber location and areas of practice. No claims of specialization or comparative superiority are made.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
