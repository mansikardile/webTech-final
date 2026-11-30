import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Award } from 'lucide-react';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

export const AboutSection: React.FC = () => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].about;
  const principles = t.principles;

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Authentic Executive Portrait & Chamber Plate */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF9F6] border border-stone-300/80 rounded-2xl p-4 sm:p-5 shadow-lg relative">
              
              <div className="relative rounded-xl overflow-hidden aspect-4/5 bg-slate-900 border border-stone-200 shadow-inner">
                <img
                  src="/images/law_library_atmosphere.jpg"
                  alt="Law Chamber and Reference Library - Adv. Neelam Kardile, Pune"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Floating Chamber Credential Tag */}
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-lg bg-slate-950/90 backdrop-blur-md border border-white/10 text-white flex items-center justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-sm tracking-wide">{t.imageTitle}</h3>
                    <p className="text-[11px] text-amber-400 font-medium">{t.imageSub}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-mono">{t.barCouncilLabel}</span>
                    <span className="text-[10px] text-amber-300 font-medium">{t.barCouncilValue}</span>
                  </div>
                </div>
              </div>

              {/* Chamber location footnote */}
              <div className="mt-4 pt-3 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t.location}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-800 font-medium">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t.experience}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio & Core Principles */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 tracking-wider uppercase mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                <span>{t.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 leading-tight">
                {t.heading}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light">
              {t.p1Prefix}
              <strong className="text-slate-900 font-medium">{t.p1Name}</strong>
              {t.p1Suffix}
            </p>

            <p className="text-sm text-slate-600 leading-relaxed font-light">
              {t.p2}
            </p>

            {/* Principles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {principles.map((p, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-2 text-slate-900 font-semibold text-xs mb-1">
                    <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{p.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <span>{t.readMore}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="text-xs font-semibold text-amber-800 hover:text-amber-900 transition-colors"
              >
                {t.scheduleMeeting}
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
