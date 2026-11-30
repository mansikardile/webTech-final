import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_DATA } from '@/shared/data/faqData';
import { Search, ChevronDown, Phone, ShieldAlert, ArrowRight, MessageSquare } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'general' | 'property' | 'agreements' | 'process'>('all');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesTab = activeTab === 'all' || faq.category === activeTab;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0A192F] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-slate-500">/</span>
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Essential informational guidance about legal procedures, document preparation, title verification, rent agreements, and office policies in Pune.
          </p>

          {/* Search */}
          <div className="mt-6 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search legal queries (e.g., rent agreement, fees, title check)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800/90 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-200/70 rounded-xl overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'general', label: 'Office & Practice' },
            { id: 'process', label: 'Consultations & Appointments' },
            { id: 'property', label: 'Property & Title Search' },
            { id: 'agreements', label: 'Rent & Legal Agreements' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white text-[#0A192F] shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-900 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
              No questions found matching your criteria.
            </div>
          )}
        </div>

        {/* Notice */}
        <div className="p-4 bg-amber-50/80 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> The FAQ answers provided above are purely for general informational and orientation purposes. They do not constitute formal legal opinions or legal advice. Individual statutory requirements may differ based on specific case documents.
          </p>
        </div>

        {/* Contact Banner */}
        <div className="p-6 bg-[#0A192F] text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold">Still have questions?</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Contact our office in Vishrantwadi, Pune, to schedule a consultation.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-[#0A192F] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shadow-xs"
          >
            Contact Office
          </Link>
        </div>
      </div>
    </div>
  );
};
