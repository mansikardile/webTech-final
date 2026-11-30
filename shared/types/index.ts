export type ServiceCategory =
  | 'all'
  | 'property-law'
  | 'legal-drafting'
  | 'registration-tenancy'
  | 'civil-family'
  | 'consultation-advisory';

export interface LegalServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  shortDescription: string;
  fullDescription: string;
  keyHighlights: string[];
  recommendedDocuments: string[];
  badge?: string;
}

export type PreferredContactMethod = 'Phone Call' | 'WhatsApp' | 'Email' | 'In-Person Consultation';

export interface InquiryFormData {
  fullName: string;
  phoneNumber: string;
  email?: string;
  legalService: string;
  preferredContactMethod: PreferredContactMethod;
  briefDescription: string;
  consentAgreed: boolean;
}

export interface InquiryRecord extends InquiryFormData {
  id: string;
  createdAt: string;
  status: 'Pending Review' | 'Contacted' | 'Archived';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'property' | 'agreements' | 'process';
}
