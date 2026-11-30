import { LegalServiceItem, ServiceCategory } from '../types';

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Legal Services', count: 20 },
  { id: 'property-law', label: 'Property Law & Due Diligence', count: 3 },
  { id: 'legal-drafting', label: 'Drafting & Documentation', count: 9 },
  { id: 'registration-tenancy', label: 'Rent Agreements & Registration', count: 3 },
  { id: 'civil-family', label: 'Civil & Family Matters', count: 4 },
  { id: 'consultation-advisory', label: 'Consultation & Advisory', count: 3 },
];

export const LEGAL_SERVICES: LegalServiceItem[] = [
  // 1. Property Law & Due Diligence
  {
    id: 'property-consultation-due-diligence',
    category: 'property-law',
    title: 'Property Legal Consultation & Due Diligence',
    shortDescription: 'Comprehensive legal examination of real estate transactions, local land regulations, and risk assessment before purchase or lease.',
    fullDescription: 'Prior to entering into high-value land, residential flat, or commercial property transactions in Pune and adjoining areas, our office conducts systematic due diligence. We review regulatory clearances, zoning permissions, sanction plans, and statutory compliance under Maharashtra Land Revenue Code and local municipal authorities.',
    keyHighlights: [
      'Preliminary purchase contract appraisal',
      'Encumbrance & easement scrutiny',
      'RERA & municipal clearance verification',
      'Transaction risk profiling'
    ],
    recommendedDocuments: [
      'Sanctioned Building Plan & Commencement Certificate',
      'Previous Title Deeds / Allotment Letter',
      'Property Tax Receipts',
      'Society NOC / Share Certificate (if applicable)'
    ]
  },
  {
    id: 'property-title-verification',
    category: 'property-law',
    title: 'Property Title Verification',
    shortDescription: 'In-depth investigation of property ownership continuity, legal heirs, encumbrances, and clear marketable title in Maharashtra.',
    fullDescription: 'Title verification ensures that the seller has clear, marketable, and unencumbered ownership rights. We scrutinize ownership flow through generations, verifying that there are no pending litigations, mortgage charges, or undisclosed co-heir disputes that could affect your investment.',
    keyHighlights: [
      'Chain of title analysis (30+ years verification capability)',
      'Sub-Registrar office records inspection',
      'Identification of active charges or co-owner liens',
      'Clarity on agricultural to non-agricultural (NA) conversion status'
    ],
    recommendedDocuments: [
      'Current 7/12 Extract (Satbara Utara) or Property Card (Malmatta Patrak)',
      'Index II (Suchi 2) of all previous recorded transactions',
      'Mutation Entries (Ferfar 6D/6A)',
      'Previous registered deeds and sale agreements'
    ]
  },
  {
    id: 'title-search-reports',
    category: 'property-law',
    title: 'Title Search Reports',
    shortDescription: 'Formal written legal title opinion and search reports required by financial institutions, buyers, and developers.',
    fullDescription: 'A formal Title Search Report provides an authoritative legal statement detailing the history of ownership, statutory clearances, and encumbrance checks conducted through the relevant Sub-Registrar offices in Pune district. Crucial for bank loans, private mortgages, and high-value acquisitions.',
    keyHighlights: [
      'Certified search of registration records across Pune sub-registrar offices',
      'Public notice issuance in local newspapers (if required)',
      'Formal advocate written title certificate',
      'Clear documentation summary for lenders & investors'
    ],
    recommendedDocuments: [
      'Chain of registered documents covering the target period (13–30 years)',
      '7/12 Extract or City Survey property card',
      'Khata Certificate and Tax Assessment records',
      'Development Agreement and Power of Attorney (for new projects)'
    ]
  },

  // 2. Legal Drafting and Documentation
  {
    id: 'legal-drafting-assistance',
    category: 'legal-drafting',
    title: 'Custom Legal Document Drafting & Scrutiny',
    shortDescription: 'Precise drafting of bespoke legal instruments tailored to client terms, safeguarding future interests and preventing ambiguities.',
    fullDescription: 'Every legal document should accurately capture client intent while complying strictly with the Indian Contract Act, Registration Act, and Transfer of Property Act. We assist in drafting, redlining, and reviewing customized covenants to mitigate legal risks.',
    keyHighlights: [
      'Tailored clauses avoiding generic boilerplate pitfalls',
      'Protection of indemnity, warranties, and remedies',
      'Stamp duty and registration requirement advisory',
      'Bilingual drafting (English & Marathi) where required'
    ],
    recommendedDocuments: [
      'Identity proofs of executing parties (Aadhaar, PAN)',
      'Term sheet or summary of agreed commercial conditions',
      'Background title or authorization papers'
    ]
  },
  {
    id: 'sale-deeds',
    category: 'legal-drafting',
    title: 'Sale Deeds (Kharedikhat)',
    shortDescription: 'Drafting and execution assistance for absolute transfer deeds of immovable property, flats, plots, and commercial units in Pune.',
    fullDescription: 'The Sale Deed is the definitive legal conveyance that transfers absolute title from seller to purchaser. Our drafting ensures precise property boundaries, consideration schedules, clear possession covenants, and indemnification against prior dues or encumbrances.',
    keyHighlights: [
      'Accurate schedule of property and boundary descriptions',
      'Detailed payment schedule & consideration reconciliation',
      'Handover of possession & original document covenants',
      'Stamp duty calculation assistance as per Ready Reckoner'
    ],
    recommendedDocuments: [
      'Executed Agreement for Sale (if prior agreement exists)',
      'Index II, 7/12 extract or Property Card',
      'PAN & Aadhaar of Buyer and Seller',
      'Payment receipts and TDS certificate (Form 26QB if applicable)'
    ]
  },
  {
    id: 'transfer-deeds',
    category: 'legal-drafting',
    title: 'Transfer Deeds (Gift, Release & Relinquishment)',
    shortDescription: 'Drafting deeds for voluntary conveyance among family members, release of ancestral rights, and cooperative society share transfers.',
    fullDescription: 'Whether executing a Gift Deed (Bakshispatra), Release Deed (Hakkasodpatra) among co-heirs, or Partition Deed, legal precision is vital to ensure statutory exemptions, correct stamp duty slabs under the Maharashtra Stamp Act, and irreversible family settlements.',
    keyHighlights: [
      'Clear renunciation clauses for relinquishing co-sharers',
      'Compliance with family concession stamp duty rules',
      'Cooperative Housing Society nomination and transfer guidance',
      'Prevention of future ownership challenges by legal heirs'
    ],
    recommendedDocuments: [
      'Genealogy chart (Vanshval) where ancestral rights are transferred',
      'Title documents of the subject property',
      'Identity documents of all transferring & receiving parties'
    ]
  },
  {
    id: 'agreements-for-sale',
    category: 'legal-drafting',
    title: 'Agreements for Sale (Banakhat / Isarpatra)',
    shortDescription: 'Binding contracts detailing payment milestones, possession timelines, builder obligations, and default clauses.',
    fullDescription: 'An Agreement for Sale establishes the enforceable mutual commitments of buyer and seller. We draft comprehensive terms covering earnest money deposits, title clearance prerequisites, time limits for execution of the final deed, and default consequences.',
    keyHighlights: [
      'Balanced default and earnest money forfeiture conditions',
      'Clear contingency clauses for title clearance and bank loan approvals',
      'Stipulation of stamp duty and registration expenses distribution',
      'Registration compliance guidance under Section 17 of the Registration Act'
    ],
    recommendedDocuments: [
      'Seller ownership records (7/12, Index II, Sanction Plans)',
      'Earnest money transaction records (cheque/NEFT details)',
      'Parties KYC and address proofs'
    ]
  },
  {
    id: 'power-of-attorney',
    category: 'legal-drafting',
    title: 'Power of Attorney (General & Special PoA)',
    shortDescription: 'Drafting General (GPA) and Special Power of Attorney (SPA) for property management, legal proceedings, and NRI property handling.',
    fullDescription: 'A Power of Attorney grants specific or broad authority to an agent to act on behalf of the principal. We draft watertight powers defining explicit boundaries, safeguarding principals against unauthorized alienation, and advising on mandatory registration requirements under Maharashtra law.',
    keyHighlights: [
      'Strict scope limitation to prevent misuse of authority',
      'Assistance for Non-Resident Indians (NRIs) and senior citizens',
      'Drafting of Special Powers for specific court or registration appearances',
      'Revocation notices and deed preparation when required'
    ],
    recommendedDocuments: [
      'Passport / Aadhaar / PAN of Principal and Attorney Agent',
      'Specific details of property or transactions to be authorized',
      'Embassy attestation guidance for overseas principals'
    ]
  },
  {
    id: 'lease-deeds',
    category: 'legal-drafting',
    title: 'Commercial & Long-Term Lease Deeds',
    shortDescription: 'Comprehensive lease agreements for commercial showrooms, office premises, industrial godowns, and institutional spaces.',
    fullDescription: 'Long-term leases (exceeding 11 months or commercial leases) require robust covenants governing rent escalation, lock-in periods, security deposit refunds, permitted usage, maintenance levies, insurance, and dispute resolution.',
    keyHighlights: [
      'Commercial fit-out and restoration covenants',
      'Rent escalation formulas and GST applicability clauses',
      'Strict termination and default cure mechanisms',
      'Mandatory registration and stamp duty compliance'
    ],
    recommendedDocuments: [
      'Commercial title & municipal tax assessment bills',
      'Corporate authorization / Board Resolution (for entity leases)',
      'Premises layout plan and inventory list'
    ]
  },
  {
    id: 'wills',
    category: 'legal-drafting',
    title: 'Wills & Testamentary Drafting (Mrutyupatra)',
    shortDescription: 'Discreet and legally sound testamentary succession planning, protecting family peace and fulfilling personal wishes.',
    fullDescription: 'A well-crafted Will prevents future estate disputes and ensures your movable and immovable properties devolve according to your desires. We assist in drafting clear, unambiguous testamentary clauses, appointing reliable executors, and advising on witness requirements and optional registration.',
    keyHighlights: [
      'Clear identification of self-acquired vs ancestral assets',
      'Appointment of executors and guardians for minor beneficiaries',
      'Codicils and modifications to existing testamentary instruments',
      'Guidance on medical fitness certification and witness criteria'
    ],
    recommendedDocuments: [
      'Schedule of assets (bank accounts, shares, real estate, gold)',
      'Identity details of testator, beneficiaries, and two independent witnesses',
      'Doctor’s fitness certificate (recommended for senior testators)'
    ]
  },
  {
    id: 'partnership-agreements',
    category: 'legal-drafting',
    title: 'Partnership & Business Agreements',
    shortDescription: 'Drafting partnership deeds, LLP agreements, service contracts, and commercial memoranda of understanding.',
    fullDescription: 'Establishing a partnership or commercial venture requires clear governance on capital contributions, profit-sharing ratios, partner responsibilities, non-compete terms, and dissolution procedures.',
    keyHighlights: [
      'Capital investment, interest, and remuneration provisions',
      'Retirement, expulsion, and insolvency mechanisms',
      'Arbitration and dispute resolution frameworks',
      'Registration with Registrar of Firms (RoF) guidance'
    ],
    recommendedDocuments: [
      'KYC documents of all partners',
      'Business address proof (rent agreement or electricity bill)',
      'Proposed capital structure and trade name particulars'
    ]
  },
  {
    id: 'affidavits-undertakings',
    category: 'legal-drafting',
    title: 'Affidavits, Indemnities & Undertakings',
    shortDescription: 'Drafting sworn affidavits, name-change declarations, duplicate certificate requests, and statutory undertakings for government offices.',
    fullDescription: 'Official declarations before notaries, executive magistrates, municipal authorities, or educational boards require precise legal phraseology. We draft affidavits for name discrepancies, lost documents, heirship declarations, and electricity meter name changes.',
    keyHighlights: [
      'Affidavits for Maharashtra State government and municipal submissions',
      'Heirship, legal status, and dependency declarations',
      'Indemnity bonds for bank duplicate deposit claims',
      'Notary attestation procedural guidance'
    ],
    recommendedDocuments: [
      'Applicant identity proof (Aadhaar / Voter ID)',
      'Relevant supporting records (gazette copies, mismatch IDs, FIR copies)'
    ]
  },

  // 3. Property Registration and Tenancy
  {
    id: 'online-rent-agreements',
    category: 'registration-tenancy',
    title: 'Online Rent Agreements (Leave & License e-Registration)',
    shortDescription: 'Government-approved electronic Leave & License agreement preparation and biometric e-registration in Vishrantwadi and Pune.',
    fullDescription: 'Under Section 55 of the Maharashtra Rent Control Act, 1999, every tenancy agreement must be in writing and registered. Our office facilitates online e-registration with verified UIDAI biometric authentication, compliant clauses, and swift electronic delivery of certified Index II without visiting Sub-Registrar offices.',
    keyHighlights: [
      'Biometric doorstep or office authentication support',
      'Accurate government stamp duty and registration fee calculations',
      'Standard 11-month or multi-year terms with police verification support',
      'Direct generation of certified Index II registered agreement'
    ],
    recommendedDocuments: [
      'Aadhaar Card & PAN Card of Licensor (Owner) and Licensee (Tenant)',
      'Aadhaar Card of two witnesses',
      'Electricity bill or Property Tax receipt for premises address verification'
    ]
  },
  {
    id: 'registered-rent-agreements',
    category: 'registration-tenancy',
    title: 'Physical Registered Rent Agreements (Sub-Registrar Office)',
    shortDescription: 'Drafting and in-person registration of tenancy and license agreements at Pune Sub-Registrar offices when online e-filing is not viable.',
    fullDescription: 'In cases involving company-leased properties, foreign nationals, power of attorney holders, or specific complex commercial terms that cannot be executed through the simplified online portal, we arrange formal drafting, stamping, and Sub-Registrar office appointment execution.',
    keyHighlights: [
      'Assistance for corporate tenants and institutional landlords',
      'Sub-Registrar appointment booking and slot management',
      'In-person document presentation and witness coordination',
      'Immediate collection of registered agreement with official stamps'
    ],
    recommendedDocuments: [
      'Original ownership documents of premises',
      'Company incorporation papers & Board Resolution (for entity leases)',
      'Original IDs and photographs of all signers and witnesses'
    ]
  },
  {
    id: 'notices-of-intimation',
    category: 'registration-tenancy',
    title: 'Notices of Intimation (Mortgage / Loan Charges)',
    shortDescription: 'Filing and registering Notice of Intimation of equitable mortgage with the Sub-Registrar under Maharashtra statutory requirements.',
    fullDescription: 'When mortgaging property by depositing title deeds with a scheduled bank or housing finance company, Section 89B of the Registration Act mandates filing a Notice of Intimation within 30 days. Our office handles prompt e-filing and registration to keep your property title compliant.',
    keyHighlights: [
      'Filing within the statutory 30-day window to avoid penalties',
      'Verification of sanction letter and list of deposited title deeds',
      'Payment of prescribed stamp duty and filing charges',
      'Certified copy procurement for bank disbursement records'
    ],
    recommendedDocuments: [
      'Bank Sanction Letter & Memorandum of Deposit of Title Deeds',
      'List of deposited original title documents',
      'Borrower KYC and property details'
    ]
  },

  // 4. Civil and Family Matters
  {
    id: 'civil-court-matters',
    category: 'civil-family',
    title: 'Civil Court Matters & Litigation Assistance',
    shortDescription: 'Legal representation, drafting of plaints, written statements, injunction applications, and civil suits in Pune civil courts.',
    fullDescription: 'Our office provides strategic legal representation for civil disputes, including suits for declaration of title, partition of ancestral properties, specific performance of contracts, recovery of dues, and applications for temporary/permanent injunctions in Pune district courts.',
    keyHighlights: [
      'Thorough case merit appraisal and statutory limitation scrutiny',
      'Drafting of plaints, written statements, and interim applications',
      'Documentary evidence collation and discovery preparation',
      'Representation at Shivaji Nagar District Court and suburban civil courts'
    ],
    recommendedDocuments: [
      'All relevant prior correspondence, legal notices, and replies',
      'Original contracts, agreements, or dispute source documents',
      'Proof of possession and title records'
    ]
  },
  {
    id: 'family-court-matters',
    category: 'civil-family',
    title: 'Family Court Matters & Matrimonial Counseling',
    shortDescription: 'Compassionate and dignified legal guidance for matrimonial disputes, mutual divorce petitions, maintenance, and child custody.',
    fullDescription: 'Matrimonial and family disputes require sensitive handling alongside rigorous legal protection. We offer legal guidance for mutual consent divorce under the Hindu Marriage Act, maintenance claims under Section 125 CrPC / Section 24 HMA, child custody arrangements, and domestic violence defense.',
    keyHighlights: [
      'Emphasis on amicable settlement and mediation wherever possible',
      'Drafting of mutual consent divorce petitions (First & Second Motion)',
      'Custody schedules and visitation agreements focusing on child welfare',
      'Confidential and respectful consultation environment'
    ],
    recommendedDocuments: [
      'Marriage Certificate or Wedding Invitation & photographs',
      'Identity and address proofs of both spouses',
      'Income documentation and financial disclosure records'
    ]
  },
  {
    id: 'succession-certificates',
    category: 'civil-family',
    title: 'Succession Certificates & Legal Heirship',
    shortDescription: 'Petition filing for succession certificates and legal heir certificates to claim deceased assets, bank deposits, and shares.',
    fullDescription: 'When an individual passes away intestate (without a will), legal heirs require a Succession Certificate from the competent civil court to claim movable securities, bank balances, mutual funds, or insurance proceeds. We guide clients through the entire court citation, public notice, and decree process.',
    keyHighlights: [
      'Drafting of succession petitions with family tree substantiation',
      'Management of court public notice publication in regional news',
      'Obtaining consent affidavits and NOCs from eligible co-heirs',
      'Procurement of certified succession certificate from civil court'
    ],
    recommendedDocuments: [
      'Original Death Certificate of the deceased',
      'Schedule of securities/assets with bank statements/share certificates',
      'Family genealogy and identity records of surviving heirs'
    ]
  },
  {
    id: 'marriage-registration-certificates',
    category: 'civil-family',
    title: 'Marriage Registration Certificates',
    shortDescription: 'Legal assistance with official marriage registration under the Maharashtra Regulation of Marriage Bureaus & Special Marriage Act.',
    fullDescription: 'Assisting newly married couples with the legal formalities required to obtain an official government Marriage Certificate in Pune. We assist with documentation verification, online portal booking, Sub-Registrar / Municipal Ward office appointment, and issuance of the certified certificate.',
    keyHighlights: [
      'Verification of age, bachelorhood/divorced status, and eligibility',
      'Preparation of joint affidavits and witness declarations',
      'Appointment scheduling with the Marriage Registrar in Pune',
      'Certificate required for visa applications, passport name changes, and spousal benefits'
    ],
    recommendedDocuments: [
      'Marriage invitation card and joint wedding photograph',
      'Age and address proofs of bride and groom (Aadhaar, Passport, Birth Certificate)',
      'Identity proofs of three adult witnesses'
    ]
  },

  // 5. Legal Consultation and Advisory
  {
    id: 'legal-documentation-review',
    category: 'consultation-advisory',
    title: 'Legal Documentation & Agreement Review',
    shortDescription: 'Independent professional review of commercial, employment, property, and vendor contracts before you sign.',
    fullDescription: 'Before signing agreements prepared by developers, financial institutions, or commercial counterparties, having an independent advocate examine the terms prevents severe liabilities. We identify unfavorable clauses, unfair indemnity burdens, and hidden charges.',
    keyHighlights: [
      'Clause-by-clause scrutiny for legal vulnerabilities',
      'Redline edits and suggested protective revisions',
      'Plain-language explanation of complex legal terminology',
      'Protection against one-sided builder or vendor agreements'
    ],
    recommendedDocuments: [
      'Draft contract or agreement copy (Word/PDF)',
      'Associated schedules, annexures, and reference letters'
    ]
  },
  {
    id: 'general-legal-consultation',
    category: 'consultation-advisory',
    title: 'Comprehensive Legal Consultation',
    shortDescription: 'One-on-one confidential consultation at the Vishrantwadi office or via telephonic conference for strategic guidance.',
    fullDescription: 'An exploratory legal consultation to evaluate your situation, understand applicable Indian laws, explore available legal remedies, and map out realistic next steps. Our office provides honest, straightforward legal perspective without unnecessary litigation encouragement.',
    keyHighlights: [
      'Direct consultation with Adv. Neelam Kardile',
      'Objective analysis of legal strengths and weaknesses',
      'Evaluation of out-of-court resolution options vs litigation',
      'Guidance on documentation preservation and statutory limitation'
    ],
    recommendedDocuments: [
      'Summary timeline of events or dispute background',
      'Copies of any received notices or communications'
    ]
  },
  {
    id: 'advisory-services',
    category: 'consultation-advisory',
    title: 'Legal Advisory for Small Businesses & Societies',
    shortDescription: 'Ongoing legal counsel for Housing Societies (CHSL), proprietary concerns, retail businesses, and local trusts.',
    fullDescription: 'Advisory assistance for Cooperative Housing Societies in Pune regarding bye-laws compliance, member disputes, deemed conveyance, and transfer charges. We also advise local businesses on commercial tenancy, supplier notices, and contract governance.',
    keyHighlights: [
      'Housing Society (CHS) bye-law advice and deemed conveyance guidance',
      'Drafting of formal legal demand notices and statutory replies',
      'Compliance review for small enterprises and sole proprietorships',
      'Preventive legal strategies minimizing operational friction'
    ],
    recommendedDocuments: [
      'Society registration certificate and bye-laws (for CHS)',
      'Business registration and relevant dispute documentation'
    ]
  }
];
