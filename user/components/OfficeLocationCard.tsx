import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Navigation, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

export const OfficeLocationCard: React.FC = () => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].contact;
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Shop+No+1+Survey+No+113%2F2+Near+JJ+Complex+Alandi+Road+Vishrantwadi+Pune+Maharashtra+India';

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
      {/* Map visual header with interactive pin */}
      <div className="relative h-56 bg-slate-100 overflow-hidden border-b border-slate-200">
        {/* Stylized Google Map iframe representation */}
        <iframe
          title="Office Location Map - Vishrantwadi, Pune"
          src="https://maps.google.com/maps?q=Shop%20No.%201,%20Survey%20No.%20113/2,%20Near%20JJ%20Complex,%20Alandi%20Road,%20Vishrantwadi,%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0 grayscale-[25%] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <div className="absolute top-3 left-3 bg-[#0A192F]/90 backdrop-blur-xs text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-md flex items-center gap-1.5 border border-amber-500/20">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>Vishrantwadi, Pune</span>
        </div>
      </div>

      {/* Office Details */}
      <div className="p-6 sm:p-7 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Chamber & Office</span>
            <span aria-hidden="true">·</span>
            <span>Pune District</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-slate-900">
            {t.officeCardTitle}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {t.addressValue}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Landmark: Situated along Alandi Road near JJ Complex. Centrally accessible from Tingre Nagar, Dighi, Dhanori, Yerawada, and Pune Airport corridor.
          </p>
        </div>

        {/* Contact list */}
        <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
          <div className="flex items-start gap-3 text-slate-700">
            <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900">{t.phoneLabel}</p>
              <div className="flex flex-col font-mono text-slate-600 mt-0.5">
                <a href="tel:+919822488256" className="hover:text-[#0A192F] transition-colors">
                  +91 9822488256
                </a>
                <a href="tel:+919922908954" className="hover:text-[#0A192F] transition-colors">
                  +91 9922908954
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 text-slate-700">
            <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900">{t.emailLabel}</p>
              <a
                href="mailto:neelamkardile10@gmail.com"
                className="text-slate-600 hover:text-[#0A192F] transition-colors break-all"
              >
                neelamkardile10@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 text-slate-700">
            <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-slate-900">{t.hoursLabel}</p>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                  Regular Schedule
                </span>
              </div>
              <p className="text-slate-600 mt-0.5">
                {t.hoursValue}
              </p>
              <p className="text-[11px] text-slate-500 italic mt-0.5">
                Sunday: By prior confirmed appointment only.
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A192F] hover:bg-[#102A4C] text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.mapsBtn}</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="https://wa.me/919822488256?text=Hello%20Adv.%20Neelam%20Kardile,%20I%20would%20like%20to%20inquire%20regarding%20legal%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Chat</span>
          </a>
        </div>
      </div>
    </div>
  );
};
