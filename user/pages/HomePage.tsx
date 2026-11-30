import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { RetellVoiceAgentSection } from '../components/RetellVoiceAgentSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { DocumentChecklistHelper } from '../components/DocumentChecklistHelper';
import { ContactForm } from '../components/ContactForm';
import { OfficeLocationCard } from '../components/OfficeLocationCard';
import { FAQSection } from '../components/FAQSection';
import { ShieldCheck, Scale, FileText } from 'lucide-react';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

export const HomePage: React.FC = () => {
  const [selectedServiceForInquiry] = useState<string>('');
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].home;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Why Choose Our Office Strip (Using strictly verified facts) */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-amber-700 shrink-0 border border-slate-200/80">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{t.whyChoose[0].title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.whyChoose[0].desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-amber-700 shrink-0 border border-slate-200/80">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{t.whyChoose[1].title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.whyChoose[1].desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-amber-700 shrink-0 border border-slate-200/80">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{t.whyChoose[2].title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {t.whyChoose[2].desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Legal Services Section */}
      <ServicesSection limit={6} />

      {/* 4. About Section Preview */}
      <AboutSection />

      {/* 5. 24/7 Voice Consultation Desk */}
      <RetellVoiceAgentSection />

      {/* 5. Interactive Document Readiness Tool */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <DocumentChecklistHelper />
        </div>
      </section>

      {/* 6. Contact Section (Form + Office Location) */}
      <section id="contact-section" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span>{t.contactEyebrowLeft}</span>
              <span aria-hidden="true">·</span>
              <span>{t.contactEyebrowRight}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
              {t.contactTitle}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.contactSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ContactForm initialService={selectedServiceForInquiry} />
            </div>

            <div className="lg:col-span-5">
              <OfficeLocationCard />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <FAQSection />
    </div>
  );
};
