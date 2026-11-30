import React, { useState } from 'react';
import { LegalServiceItem, ServiceCategory } from '@/shared/types';
import { SERVICE_CATEGORIES, LEGAL_SERVICES } from '@/shared/data/servicesData';
import { ServiceCard } from './ServiceCard';
import { DocumentChecklistModal } from './DocumentChecklistModal';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';
import { CATEGORY_LABELS_I18N } from '@/shared/data/servicesI18n';

interface ServicesSectionProps {
  initialCategory?: ServiceCategory;
  showAllInitially?: boolean;
  limit?: number;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  initialCategory = 'all',
  limit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(initialCategory);
  const [checklistService, setChecklistService] = useState<LegalServiceItem | null>(null);
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].services;
  const categoryLabels = CATEGORY_LABELS_I18N[lang];

  const filteredServices = selectedCategory === 'all'
    ? LEGAL_SERVICES
    : LEGAL_SERVICES.filter((s) => s.category === selectedCategory);

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-[#F8FAFC] to-white relative">
      {/* Subtle ambient decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] text-slate-400 mb-2 uppercase tracking-[0.15em] font-semibold">
              <div className="w-1 h-3 rounded-full bg-gradient-to-b from-amber-400 to-amber-600"></div>
              <span>{t.eyebrowLeft}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>{t.eyebrowRight}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-serif font-bold text-slate-900 leading-tight">
              {t.heading}
            </h2>
            <p className="mt-3 text-[13px] sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
              {t.subheading}
            </p>
          </div>

          <Link
            to="/services"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] hover:text-amber-700 transition-colors shrink-0 px-4 py-2 rounded-xl bg-slate-100 hover:bg-amber-50"
          >
            <span>{t.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100/80 rounded-2xl overflow-x-auto no-scrollbar mb-10 border border-slate-200/50">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 text-xs font-medium rounded-xl whitespace-nowrap transition-all duration-300 cursor-pointer shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#0A192F] shadow-md shadow-slate-200/60 font-semibold'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
              }`}
            >
              <span>{categoryLabels[cat.id] || cat.label}</span>
              <span className="ml-1.5 text-[10px] opacity-50 font-mono">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service, i) => (
            <div key={service.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <ServiceCard
                service={service}
                onOpenChecklist={(s) => setChecklistService(s)}
                categoryLabel={categoryLabels[service.category]}
              />
            </div>
          ))}
        </div>

        {/* Ethical disclaimer */}
        <div className="mt-12 p-5 glass-card rounded-2xl text-xs text-slate-500 flex items-start gap-3.5 border-amber-200/40">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
          </div>
          <p className="leading-relaxed">
            <strong className="text-slate-700">{t.legalNoticeTitle}</strong> {t.legalNoticeBody}
          </p>
        </div>
      </div>

      {/* Modal for Document Checklist */}
      <DocumentChecklistModal
        service={checklistService}
        onClose={() => setChecklistService(null)}
      />
    </section>
  );
};
