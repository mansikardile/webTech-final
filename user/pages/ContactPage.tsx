import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { OfficeLocationCard } from '../components/OfficeLocationCard';
import { Phone, Mail, MapPin, Clock, ShieldAlert, ArrowRight, MessageSquare, Sparkles, Globe, Radio } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0A192F] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-slate-500">/</span>
            <span>Contact the Office</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Contact & Office Location
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Reach out to Adv. Neelam Kardile’s legal office in Vishrantwadi, Pune, for consultation inquiries, document scrutiny, and deed registration assistance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
        {/* Retell AI Voice Assistant Highlight Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-[#0A192F] to-slate-900 rounded-2xl p-6 sm:p-7 border border-amber-500/30 shadow-xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Retell AI Voice Receptionist · Live WebRTC</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                Prefer to Speak? Try Our Retell AI Voice Bot
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Give an instant in-browser voice call. Speak naturally to describe your property, deed drafting, or court inquiry, and our Retell AI voice agent automatically summarizes your consultation for Adv. Neelam Kardile.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href="/#retell-voice-agent"
                className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 animate-bounce" />
                <span>Talk to Retell AI Voice Bot</span>
              </a>

              <a
                href="tel:+919822488256"
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 border border-slate-700 transition-colors"
              >
                <Radio className="w-4 h-4 text-amber-400" />
                <span>Direct Dial: +91 9822488256</span>
              </a>
            </div>
          </div>
        </div>
        {/* Contact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Telephone Numbers</p>
              <div className="flex flex-col font-mono text-xs font-semibold text-slate-900 mt-1">
                <a href="tel:+919822488256" className="hover:text-amber-700 transition-colors">
                  +91 9822488256
                </a>
                <a href="tel:+919922908954" className="hover:text-amber-700 transition-colors">
                  +91 9922908954
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Email Address</p>
              <a
                href="mailto:neelamkardile10@gmail.com"
                className="text-xs font-semibold text-slate-900 hover:text-amber-700 transition-colors break-all mt-1 block"
              >
                neelamkardile10@gmail.com
              </a>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Office Location</p>
              <p className="text-xs font-semibold text-slate-900 mt-1">
                Vishrantwadi, Pune
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Near JJ Complex, Alandi Road</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Chamber Hours</p>
              <p className="text-xs font-semibold text-slate-900 mt-1">
                Mon–Sat: 10:00 AM – 8:00 PM
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Sunday by prior appointment</p>
            </div>
          </div>
        </div>

        {/* Form and Location Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactForm initialService={requestedService} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <OfficeLocationCard />

            {/* Quick consultation guidance */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-600" />
                <span>Visiting the Vishrantwadi Chamber</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                To respect your valuable time and avoid conflicts with court appearances or Sub-Registrar registrations, we recommend scheduling an appointment before visiting the office.
              </p>
              <div className="pt-2">
                <a
                  href="tel:+919822488256"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] hover:text-amber-700"
                >
                  <span>Call to Confirm Time: +91 9822488256</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
