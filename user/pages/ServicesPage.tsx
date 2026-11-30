import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SERVICE_CATEGORIES, LEGAL_SERVICES } from '@/shared/data/servicesData';
import { ServiceCategory, LegalServiceItem } from '@/shared/types';
import { ServiceCard } from '../components/ServiceCard';
import { DocumentChecklistModal } from '../components/DocumentChecklistModal';
import { Search, ShieldAlert, ArrowRight, FileCheck, Phone } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('cat') as ServiceCategory | null;

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(
    categoryParam || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [checklistService, setChecklistService] = useState<LegalServiceItem | null>(null);

  useEffect(() => {
    if (categoryParam && SERVICE_CATEGORIES.some((c) => c.id === categoryParam)) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const handleCategoryChange = (catId: ServiceCategory) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      searchParams.delete('cat');
    } else {
      searchParams.set('cat', catId);
    }
    setSearchParams(searchParams);
  };

  const filteredServices = LEGAL_SERVICES.filter((service) => {
    const matchesCategory =
      activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.keyHighlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0A192F] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true" className="text-slate-500">/</span>
            <span>Legal Services Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Legal Services & Practice Areas
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Comprehensive legal assistance in property due diligence, document drafting, tenancy registrations, civil disputes, and advisory across Pune.
          </p>

          {/* Search bar inside header */}
          <div className="mt-6 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g., Sale Deed, Title Report, Will, Rent Agreement)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-800/90 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-200/70 rounded-xl overflow-x-auto no-scrollbar">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-white text-[#0A192F] shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              <span>{cat.label}</span>
              <span className="ml-1.5 text-[11px] opacity-75 font-mono">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Results count & status */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}
          </span>
          <span className="font-mono text-[11px]">Vishrantwadi, Pune Jurisdiction</span>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onOpenChecklist={(s) => setChecklistService(s)}
                categoryLabel={
                  SERVICE_CATEGORIES.find((c) => c.id === service.category)?.label
                }
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-xl border border-slate-200 space-y-3">
            <p className="text-sm font-medium text-slate-800">
              No legal services found matching your criteria.
            </p>
            <p className="text-xs text-slate-500">
              Please adjust your search terms or contact the office directly at +91 9822488256.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Informational Guidance Notice */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-slate-900">
              Statutory Disclaimer on Legal Services
            </p>
            <p className="leading-relaxed">
              The services detailed above are listed for informational clarity under Bar Council of India guidelines. They do not constitute an advertisement or an offer of representation. Legal outcomes depend upon individual documentation, registration verification, court jurisdictions, and factual appraisal during consultation.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for Document Checklist */}
      <DocumentChecklistModal
        service={checklistService}
        onClose={() => setChecklistService(null)}
      />
    </div>
  );
};
