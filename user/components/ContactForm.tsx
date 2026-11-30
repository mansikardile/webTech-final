import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Lock,
  PhoneCall,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Check,
  ExternalLink,
} from 'lucide-react';
import { InquiryFormData, PreferredContactMethod } from '@/shared/types';
import { LEGAL_SERVICES } from '@/shared/data/servicesData';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

interface ContactFormProps {
  initialService?: string;
  onSuccess?: (inquiryId: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService = '',
  onSuccess,
}) => {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].contact;
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    legalService: initialService || 'Property Legal Consultation & Due Diligence',
    preferredContactMethod: 'Phone Call',
    briefDescription: '',
    consentAgreed: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<null | {
    inquiryId: string;
    message: string;
    preferredMethod: string;
  }>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Sync if initialService changes via query param
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, legalService: initialService }));
    }
  }, [initialService]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    // Phone validation
    const cleanPhone = formData.phoneNumber.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required for follow-up.';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit Indian phone number (e.g. 9822488256).';
    }

    // Email validation (optional, but validated if present)
    if (formData.email && formData.email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.legalService) {
      newErrors.legalService = 'Please select the required legal service.';
    }

    if (!formData.briefDescription.trim() || formData.briefDescription.trim().length < 5) {
      newErrors.briefDescription = 'Please provide a brief outline of your legal matter (at least 5 characters).';
    }

    if (!formData.consentAgreed) {
      newErrors.consentAgreed = 'You must confirm the statutory disclaimer acknowledgment.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Connect to backend endpoint POST /api/inquiries
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phoneNumber: formData.phoneNumber.trim(),
          email: formData.email?.trim() || null,
          legalService: formData.legalService,
          preferredContactMethod: formData.preferredContactMethod,
          briefDescription: formData.briefDescription.trim(),
          consentAgreed: formData.consentAgreed,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitSuccess({
          inquiryId: result.inquiryId,
          message: result.message || 'Your inquiry was recorded successfully.',
          preferredMethod: result.preferredContactMethod || formData.preferredContactMethod,
        });

        // Reset form
        setFormData({
          fullName: '',
          phoneNumber: '',
          email: '',
          legalService: 'Property Legal Consultation & Due Diligence',
          preferredContactMethod: 'Phone Call',
          briefDescription: '',
          consentAgreed: false,
        });

        if (onSuccess) {
          onSuccess(result.inquiryId);
        }
      } else {
        setSubmitError(result.error || 'Failed to submit inquiry. Please try calling the office directly.');
      }
    } catch (networkErr) {
      setSubmitError(
        'Unable to reach the chamber server right now. Please check your connection and try again, or call +91 9822488256 directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods: PreferredContactMethod[] = [
    'Phone Call',
    'WhatsApp',
    'Email',
    'In-Person Consultation',
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
      {/* Form header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
          <span>Official Communication</span>
          <span aria-hidden="true">·</span>
          <span>Confidential Intake</span>
        </div>
        <h3 className="text-xl font-serif font-bold text-slate-900">
          {t.formTitle}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          {t.formSubtitle}
        </p>
      </div>

      {/* Sensitive information warning notice */}
      <div className="mb-6 p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-lg flex items-start gap-2.5 text-xs text-amber-900">
        <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Privacy Notice:</strong> Please do <em>not</em> submit confidential court evidence, banking credentials, or urgent litigation emergencies through this public form. For urgent matters, call the office directly.
        </p>
      </div>

      {/* Success Confirmation State */}
      {submitSuccess ? (
        <div className="p-6 bg-emerald-50/90 border border-emerald-200 rounded-xl space-y-4 text-emerald-950 animate-in fade-in duration-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-base">Inquiry Submitted Successfully</h4>
              <p className="text-xs text-emerald-800">
                Reference ID: <span className="font-mono font-bold text-emerald-900">{submitSuccess.inquiryId}</span>
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
            {submitSuccess.message}
          </p>

          <div className="pt-3 border-t border-emerald-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href="tel:+919822488256"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 text-white rounded-lg font-medium hover:bg-emerald-900 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call: +91 9822488256</span>
              </a>

              {submitSuccess.preferredMethod === 'WhatsApp' && (
                <a
                  href={`https://wa.me/919822488256?text=${encodeURIComponent(
                    `Hello Adv. Neelam Kardile, I submitted inquiry ${submitSuccess.inquiryId} on your website and would like to follow up.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white rounded-lg font-medium hover:bg-emerald-800 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSubmitSuccess(null)}
              className="text-xs font-semibold text-emerald-900 underline underline-offset-2 hover:text-emerald-700 cursor-pointer py-1"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
          {submitError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-slate-800 mb-1">
              {t.fullName}
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder={t.fullNamePlaceholder}
              className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#0A192F]/20 focus:border-[#0A192F] transition-colors ${
                errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
              }`}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
          </div>

          {/* Phone Number & Email Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phoneNumber" className="block text-xs font-semibold text-slate-800 mb-1">
                {t.phone}
              </label>
              <div className="relative">
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder={t.phonePlaceholder}
                  className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#0A192F]/20 focus:border-[#0A192F] font-mono transition-colors ${
                    errors.phoneNumber ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                  }`}
                />
              </div>
              {errors.phoneNumber && <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-800 mb-1">
                {t.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t.emailPlaceholder}
                className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#0A192F]/20 focus:border-[#0A192F] transition-colors ${
                  errors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>

          {/* Legal Service Selection */}
          <div>
            <label htmlFor="legalService" className="block text-xs font-semibold text-slate-800 mb-1">
              {t.service}
            </label>
            <select
              id="legalService"
              name="legalService"
              value={formData.legalService}
              onChange={(e) => setFormData({ ...formData, legalService: e.target.value })}
              className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#0A192F]/20 focus:border-[#0A192F] transition-colors ${
                errors.legalService ? 'border-red-400' : 'border-slate-300'
              }`}
            >
              {LEGAL_SERVICES.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
            {errors.legalService && <p className="mt-1 text-xs text-red-600">{errors.legalService}</p>}
          </div>

          {/* Preferred Contact Method */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-800">
                Preferred Contact Method <span className="text-amber-600">*</span>
              </label>
              <span className="text-[11px] text-slate-500 font-normal">
                Click to choose how to connect
              </span>
            </div>

            {/* Interactive Button Group */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {contactMethods.map((method) => {
                const isSelected = formData.preferredContactMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, preferredContactMethod: method }));
                    }}
                    aria-pressed={isSelected}
                    className={`flex items-center justify-center gap-1.5 p-2.5 text-xs rounded-lg border font-medium transition-all duration-150 cursor-pointer text-center select-none ${
                      isSelected
                        ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-sm font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    {method === 'Phone Call' && (
                      <Phone className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                    )}
                    {method === 'WhatsApp' && (
                      <MessageSquare className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`} />
                    )}
                    {method === 'Email' && (
                      <Mail className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                    )}
                    {method === 'In-Person Consultation' && (
                      <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                    )}
                    <span>{method}</span>
                    {isSelected && (
                      <Check className="w-3 h-3 text-amber-400 shrink-0 ml-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Contextual Helper & Direct Action for Selected Method */}
            <div className="mt-2.5 p-3 rounded-lg border bg-slate-50/90 border-slate-200 text-xs text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              {formData.preferredContactMethod === 'Phone Call' && (
                <>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Our office will call you. Prefer to speak right now?</span>
                  </div>
                  <a
                    href="tel:+919822488256"
                    className="inline-flex items-center gap-1 font-semibold text-[#0A192F] hover:text-amber-700 underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    <span>Call +91 9822488256</span>
                  </a>
                </>
              )}

              {formData.preferredContactMethod === 'WhatsApp' && (
                <>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>We will reply on WhatsApp. Prefer instant chat right now?</span>
                  </div>
                  <a
                    href={`https://wa.me/919822488256?text=${encodeURIComponent(
                      `Hello Adv. Neelam Kardile, I am inquiring about ${formData.legalService || 'legal services'}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}

              {formData.preferredContactMethod === 'Email' && (
                <>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>We will email our reply. Please ensure your Email Address is entered above.</span>
                  </div>
                  <a
                    href={`mailto:neelamkardile10@gmail.com?subject=${encodeURIComponent(
                      `Legal Inquiry - ${formData.legalService}`
                    )}`}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    <span>Email Directly</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}

              {formData.preferredContactMethod === 'In-Person Consultation' && (
                <>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>We will schedule your visit to Shop No. 1, Alandi Road, Vishrantwadi.</span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Shop+No+1+Survey+No+113%2F2+Near+JJ+Complex+Alandi+Road+Vishrantwadi+Pune+Maharashtra+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0A192F] hover:text-amber-700 underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Brief Description */}
          <div>
            <label htmlFor="briefDescription" className="block text-xs font-semibold text-slate-800 mb-1">
              {t.description}
            </label>
            <textarea
              id="briefDescription"
              name="briefDescription"
              rows={3}
              value={formData.briefDescription}
              onChange={(e) => setFormData({ ...formData, briefDescription: e.target.value })}
              placeholder={t.descriptionPlaceholder}
              className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#0A192F]/20 focus:border-[#0A192F] transition-colors ${
                errors.briefDescription ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
              }`}
            />
            {errors.briefDescription && (
              <p className="mt-1 text-xs text-red-600">{errors.briefDescription}</p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                name="consentAgreed"
                checked={formData.consentAgreed}
                onChange={(e) => setFormData({ ...formData, consentAgreed: e.target.checked })}
                className="mt-0.5 rounded border-slate-300 text-[#0A192F] focus:ring-[#0A192F]"
              />
              <span className="text-xs text-slate-600 leading-normal">
                {t.consent}
              </span>
            </label>
            {errors.consentAgreed && (
              <p className="mt-1 text-xs text-red-600 pl-6">{errors.consentAgreed}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0A192F] hover:bg-[#102A4C] disabled:bg-slate-400 text-white text-sm font-medium rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                  <span>{t.submittingBtn}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>{t.submitBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
