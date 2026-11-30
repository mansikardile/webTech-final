import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck, Check, ChevronRight } from 'lucide-react';
import { LegalServiceItem } from '@/shared/types';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';
import { SERVICE_TEXT_I18N } from '@/shared/data/servicesI18n';

interface ServiceCardProps {
  service: LegalServiceItem;
  onOpenChecklist: (service: LegalServiceItem) => void;
  categoryLabel?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onOpenChecklist,
  categoryLabel,
}) => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].services;
  const localized = lang !== 'en' ? SERVICE_TEXT_I18N[lang][service.id] : undefined;
  const displayTitle = localized?.title || service.title;
  const displayDesc = localized?.shortDescription || service.shortDescription;

  return (
    <article className="group relative bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 hover-lift flex flex-col justify-between overflow-hidden">
      {/* Subtle top gradient accent on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div>
        {/* Metadata header */}
        <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-3 font-medium uppercase tracking-wider">
          <span>{categoryLabel || 'Legal Practice'}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true"></span>
          <span>{t.cardLocation}</span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 group-hover:text-[#0A192F] transition-colors leading-snug">
          {displayTitle}
        </h3>

        {/* Short Description */}
        <p className="mt-2.5 text-[13px] text-slate-500 leading-relaxed">
          {displayDesc}
        </p>

        {/* Key Highlights */}
        <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
          {service.keyHighlights.slice(0, 3).map((hl, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-[12px] text-slate-600">
              <div className="w-4 h-4 rounded-full bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-2.5 h-2.5 text-amber-600" />
              </div>
              <span className="line-clamp-1">{hl}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenChecklist(service)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0A192F] transition-all cursor-pointer py-1.5 px-2 -ml-2 rounded-lg hover:bg-slate-50 group/btn"
        >
          <FileCheck className="w-3.5 h-3.5 text-amber-500 group-hover/btn:scale-110 transition-transform" />
          <span>{t.checkDocuments}</span>
        </button>

        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] hover:text-amber-700 transition-all py-1.5 px-2 -mr-2 rounded-lg hover:bg-amber-50 shrink-0"
        >
          <span>{t.inquire}</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  );
};
