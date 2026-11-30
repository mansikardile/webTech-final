import React, { useState } from 'react';
import { ChevronDown, Search, MessageSquare } from 'lucide-react';
import { FAQ_DATA } from '@/shared/data/faqData';
import { FAQ_DATA_I18N } from '@/shared/data/faqI18n';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';
import { Link } from 'react-router-dom';

export const FAQSection: React.FC = () => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].faq;
  const activeFaqData = lang === 'en' ? FAQ_DATA : FAQ_DATA_I18N[lang];

  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = activeFaqData.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white to-[#F8FAFC] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2.5 text-[11px] text-slate-400 mb-2 uppercase tracking-[0.15em] font-semibold">
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
            {t.heading}
          </h2>
          <p className="mt-3 text-[13px] sm:text-sm text-slate-500 leading-relaxed">
            {t.subheading}
          </p>

          {/* Search box */}
          <div className="mt-7 relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. rent agreement, title check)..."
              className="w-full pl-11 pr-4 py-3 text-xs bg-white border border-slate-200/80 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-400/20 focus:border-amber-400/50 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-amber-200/60 bg-white shadow-md shadow-amber-100/30'
                      : 'border-slate-200/60 bg-white/80 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className={`text-[14px] font-semibold leading-snug transition-colors ${
                      isOpen ? 'text-[#0A192F]' : 'text-slate-700 group-hover:text-slate-900'
                    }`}>
                      {faq.question}
                    </span>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-amber-100 rotate-180'
                        : 'bg-slate-100 group-hover:bg-slate-200'
                    }`}>
                      <ChevronDown
                        className={`w-4 h-4 ${isOpen ? 'text-amber-700' : 'text-slate-500'}`}
                      />
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-5 pt-0 text-[13px] text-slate-600 leading-[1.8] border-t border-slate-100">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-10 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">
              No matching questions found for "{searchQuery}". Please contact the office directly at +91 9822488256.
            </div>
          )}
        </div>

        {/* Contact prompt */}
        <div className="mt-12 p-6 glass-dark rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">{t.stillHaveQuestions}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {SITE_TRANSLATIONS[lang].home.contactSubtitle}
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-[#0A192F] text-xs font-semibold rounded-xl transition-all whitespace-nowrap shadow-lg shadow-amber-500/15 hover-lift"
          >
            {t.contactUsBtn}
          </Link>
        </div>
      </div>
    </section>
  );
};
