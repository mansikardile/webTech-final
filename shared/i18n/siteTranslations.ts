import { SiteLang } from '../LanguageContext';

export const SITE_TRANSLATIONS: Record<
  SiteLang,
  {
    brand: {
      name: string;
      subtitle: string;
      topBar: string;
      voiceIntake: string;
      bciNotice: string;
    };
    nav: {
      home: string;
      about: string;
      services: string;
      contact: string;
      faq: string;
      voiceConsultation: string;
      scheduleAppointment: string;
    };
    hero: {
      chipOffice: string;
      chipRegd: string;
      headlinePart1: string;
      headlinePart2: string;
      leadPrefix: string;
      leadName: string;
      leadSuffix: string;
      pillars: { title: string; desc: string }[];
      ctaSchedule: string;
      ctaVoice: string;
      ctaServices: string;
      complianceNote: string;
      cardBadge: string;
      cardQualification: string;
      cardAddressLabel: string;
      cardAddressValue: string;
      cardContactLabel: string;
      cardFocusLabel: string;
      cardFocusValue: string;
      cardPreBooking: string;
      cardRequestAppt: string;
    };
    home: {
      whyChoose: { title: string; desc: string }[];
      contactEyebrowLeft: string;
      contactEyebrowRight: string;
      contactTitle: string;
      contactSubtitle: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      p1Prefix: string;
      p1Name: string;
      p1Suffix: string;
      p2: string;
      principles: { title: string; desc: string }[];
      readMore: string;
      scheduleMeeting: string;
      imageTitle: string;
      imageSub: string;
      barCouncilLabel: string;
      barCouncilValue: string;
      location: string;
      experience: string;
    };
    services: {
      eyebrowLeft: string;
      eyebrowRight: string;
      heading: string;
      subheading: string;
      viewAll: string;
      checkDocuments: string;
      inquire: string;
      cardLocation: string;
      legalNoticeTitle: string;
      legalNoticeBody: string;
      allServicesLabel: string;
    };
    checklist: {
      badge: string;
      heading: string;
      subheading: string;
      selectPrompt: string;
      requiredDocsTitle: string;
      tipText: string;
    };
    contact: {
      formTitle: string;
      formSubtitle: string;
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      preferredMethod: string;
      methods: string[];
      description: string;
      descriptionPlaceholder: string;
      consent: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      refCode: string;
      officeCardTitle: string;
      addressLabel: string;
      addressValue: string;
      hoursLabel: string;
      hoursValue: string;
      phoneLabel: string;
      emailLabel: string;
      mapsBtn: string;
    };
    faq: {
      eyebrow: string;
      heading: string;
      subheading: string;
      viewAll: string;
      stillHaveQuestions: string;
      contactUsBtn: string;
    };
    footer: {
      aboutText: string;
      officeLabel: string;
      officeValue: string;
      jurisdictionLabel: string;
      jurisdictionValue: string;
      quickNavTitle: string;
      practiceTitle: string;
      officeInfoTitle: string;
      openMaps: string;
      bciTitle: string;
      viewBci: string;
      bciBody: string;
      rights: string;
      privacy: string;
      terms: string;
      advocateDesk: string;
    };
  }
> = {
  en: {
    brand: {
      name: 'Adv. Neelam Kardile',
      subtitle: 'Advocate Office · Pune',
      topBar: 'Advocate Office at Vishrantwadi, Pune · Legal Documentation & Advisory',
      voiceIntake: '24/7 Voice Intake',
      bciNotice: 'BCI Notice',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      faq: 'FAQ',
      voiceConsultation: 'Voice Consultation',
      scheduleAppointment: 'Schedule Appointment',
    },
    hero: {
      chipOffice: 'Advocate Office · Vishrantwadi, Pune',
      chipRegd: 'Bar Council Regd.',
      headlinePart1: 'Authoritative Legal Counsel.',
      headlinePart2: 'Diligence, Clarity & Integrity.',
      leadPrefix: 'Welcome to the law practice of',
      leadName: 'Adv. Neelam Kardile (B.A. LL.B.)',
      leadSuffix:
        '. Providing rigorous property title due diligence, precision drafting of legal deeds and agreements, statutory online rent registrations, and strategic counsel across Pune District & Sessions Courts and Bombay High Court.',
      pillars: [
        { title: 'Title Scrutiny', desc: '30-yr Search & 7/12 Due Diligence' },
        { title: 'Legal Drafting', desc: 'Sale Deeds, Wills, Tenancy & MoUs' },
        { title: 'Court Advisory', desc: 'Civil, Commercial & Family Matters' },
      ],
      ctaSchedule: 'Schedule Consultation',
      ctaVoice: '24/7 Voice Intake Desk',
      ctaServices: 'Explore Practice Areas',
      complianceNote: 'Compliant with Bar Council of India standards. Consultations by scheduled appointment.',
      cardBadge: 'Office · Vishrantwadi, Pune',
      cardQualification: 'B.A. LL.B. · Advocate High Court & District Courts',
      cardAddressLabel: 'Office Address',
      cardAddressValue: 'Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune – 411015',
      cardContactLabel: 'Office Contact',
      cardFocusLabel: 'Practice Focus',
      cardFocusValue: 'Property Title Search · Deed Registrations · Rent Agreements · Civil Advisory',
      cardPreBooking: 'Pre-Booking Required',
      cardRequestAppt: 'Request Appointment',
    },
    home: {
      whyChoose: [
        {
          title: 'Direct Advocate Attention',
          desc: 'Your legal documents and concerns receive personalized review by Adv. Neelam Kardile rather than being delegated to intermediaries.',
        },
        {
          title: 'Meticulous Title Due Diligence',
          desc: 'Rigorous scrutiny of 7/12 extracts, Index II records, and ancestral ownership chains across Pune and suburban sub-registrar offices.',
        },
        {
          title: 'Transparent & Ethical Practice',
          desc: 'Plain-language advice, realistic legal timelines, and strictly transparent fee expectations in compliance with Bar Council standards.',
        },
      ],
      contactEyebrowLeft: 'Office Appointments',
      contactEyebrowRight: 'Vishrantwadi, Pune',
      contactTitle: 'Schedule a Consultation or Inquiry',
      contactSubtitle:
        'Submit your inquiry online or reach out directly to schedule a dedicated in-person meeting at our office in Vishrantwadi, Pune.',
    },
    about: {
      eyebrow: 'The Practice & Methodology',
      heading: 'Dedicated Legal Practice Rooted in Diligence, Clarity & Ethics',
      p1Prefix: '',
      p1Name: 'Adv. Neelam Kardile',
      p1Suffix:
        ' is an independent advocate practicing in Pune, Maharashtra. Operating from her office in Vishrantwadi, she provides comprehensive legal services encompassing property title search reports, conveyance deed registrations, statutory online leave & license agreements, civil dispute counseling, and family court representation.',
      p2: 'Whether conducting pre-purchase title due diligence for high-value real estate or drafting commercial contracts, our office prioritizes precision and clear client communication, safeguarding client rights while avoiding unnecessary litigation.',
      principles: [
        {
          title: 'Meticulous Scrutiny',
          desc: 'Rigorous title verification of 7/12 extracts, Index II, and 30-year deed chains to safeguard high-value property investments.',
        },
        {
          title: 'Transparent Advisory',
          desc: 'Honest legal risk assessment, procedural timelines, and clear fee terms without confusing legal jargon.',
        },
        {
          title: 'Strict Confidentiality',
          desc: 'Uncompromising discretion for all client documentation, financial records, matrimonial, and family affairs.',
        },
        {
          title: 'BCI Ethical Compliance',
          desc: 'Complete adherence to Bar Council of India standards, prioritizing pre-litigation resolution and client rights.',
        },
      ],
      readMore: 'Read Full Background & Credentials',
      scheduleMeeting: 'Schedule an In-Person Meeting →',
      imageTitle: 'Law Office & Library',
      imageSub: 'Adv. Neelam Kardile · B.A. LL.B.',
      barCouncilLabel: 'Bar Council of',
      barCouncilValue: 'Maharashtra & Goa',
      location: 'Vishrantwadi, Pune',
      experience: '12+ Yrs Practice',
    },
    services: {
      eyebrowLeft: 'Practice Portfolio',
      eyebrowRight: 'Pune Legal Services',
      heading: 'Legal Services & Practice Areas',
      subheading:
        'Organized into clear practice categories. Each matter is handled with individual scrutiny to protect your statutory rights under Indian law.',
      viewAll: 'View All 20 Services',
      checkDocuments: 'Check Documents',
      inquire: 'Inquire',
      cardLocation: 'Pune',
      legalNoticeTitle: 'Legal Notice:',
      legalNoticeBody:
        'The descriptions provided above are purely informative. Indian law does not permit advocates to guarantee specific judicial outcomes. Every property title, deed, and dispute requires independent fact assessment.',
      allServicesLabel: 'All Legal Services',
    },
    checklist: {
      badge: 'Document Readiness Helper',
      heading: 'Prepare Your Documents Before Consultation',
      subheading:
        'Select a legal service below to view the standard documents required for smooth processing at Sub-Registrar offices or courts in Pune.',
      selectPrompt: 'Select Legal Service:',
      requiredDocsTitle: 'Recommended Documents Checklist',
      tipText: 'Bring original documents along with two self-attested photocopies where applicable.',
    },
    contact: {
      formTitle: 'Submit a Legal Inquiry',
      formSubtitle: 'Please share your contact details and a brief outline of your matter.',
      fullName: 'Full Name *',
      fullNamePlaceholder: 'e.g. Rajesh Deshmukh',
      phone: 'Mobile Number *',
      phonePlaceholder: 'e.g. 9822488256',
      email: 'Email Address (Optional)',
      emailPlaceholder: 'e.g. name@example.com',
      service: 'Legal Service Required *',
      preferredMethod: 'Preferred Contact Method',
      methods: ['Phone Call', 'WhatsApp', 'In-Person Office Visit', 'Email'],
      description: 'Brief Outline of Your Matter *',
      descriptionPlaceholder: 'Describe your property, agreement, or legal question briefly...',
      consent:
        'I acknowledge that submitting this inquiry is solely for informational communication and does not create an advocate-client relationship under Bar Council of India rules.',
      submitBtn: 'Submit Inquiry',
      submittingBtn: 'Submitting...',
      successTitle: 'Inquiry Recorded Successfully',
      refCode: 'Reference ID:',
      officeCardTitle: 'Office Location & Hours',
      addressLabel: 'Office Address',
      addressValue: 'Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune – 411015',
      hoursLabel: 'Consultation Hours',
      hoursValue: 'Monday – Saturday · 10:00 AM – 8:00 PM (By Appointment)',
      phoneLabel: 'Direct Telephone',
      emailLabel: 'Official Email',
      mapsBtn: 'Open in Google Maps',
    },
    faq: {
      eyebrow: 'Common Questions',
      heading: 'Frequently Asked Questions',
      subheading: 'Clear answers regarding consultations, property verification, rent agreements, and office procedures.',
      viewAll: 'View All FAQs',
      stillHaveQuestions: 'Have a specific question about your matter?',
      contactUsBtn: 'Contact the Office',
    },
    footer: {
      aboutText:
        'Professional legal practice located in Vishrantwadi, Pune. Providing legal consultation, property due diligence, title verification, agreement drafting, and court advisory.',
      officeLabel: 'Office:',
      officeValue: 'Vishrantwadi, Pune',
      jurisdictionLabel: 'Jurisdictions:',
      jurisdictionValue: 'Pune District & Suburban Courts',
      quickNavTitle: 'Quick Navigation',
      practiceTitle: 'Key Practice Focus',
      officeInfoTitle: 'Office Information',
      openMaps: 'Open in Google Maps',
      bciTitle: 'Statutory Notice – Bar Council of India Rule 36',
      viewBci: 'View Full Bar Council Notice',
      bciBody:
        "As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. The contents of this website are purely for general informational and educational purposes at the user's voluntary request and should not be construed as legal advice. Visiting this website or submitting an inquiry does not constitute or establish an advocate-client relationship.",
      rights: 'Adv. Neelam Kardile – Advocate Office, Pune. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms & Disclaimers',
      advocateDesk: 'Advocate Desk',
    },
  },
  hi: {
    brand: {
      name: 'एड. नीलम करडिले',
      subtitle: 'अधिवक्ता कार्यालय · पुणे',
      topBar: 'विश्रांतवाड़ी, पुणे में अधिवक्ता कार्यालय · विधिक दस्तावेज़ एवं परामर्श',
      voiceIntake: '24/7 वॉइस सहायता',
      bciNotice: 'BCI सूचना',
    },
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'परिचय',
      services: 'सेवाएँ',
      contact: 'संपर्क',
      faq: 'सामान्य प्रश्न',
      voiceConsultation: 'वॉइस परामर्श',
      scheduleAppointment: 'अपॉइंटमेंट लें',
    },
    hero: {
      chipOffice: 'अधिवक्ता कार्यालय · विश्रांतवाड़ी, पुणे',
      chipRegd: 'बार काउंसिल पंजीकृत',
      headlinePart1: 'विश्वसनीय विधिक परामर्श।',
      headlinePart2: 'सटीकता, स्पष्टता और निष्ठा।',
      leadPrefix: 'स्वागत है',
      leadName: 'एड. नीलम करडिले (B.A. LL.B.)',
      leadSuffix:
        ' के विधिक कार्यालय में। पुणे जिला एवं सत्र न्यायालय तथा बॉम्बे हाई कोर्ट में प्रॉपर्टी टाइटल जांच, विधिक दस्तावेज़ एवं करार ड्राफ्टिंग, ऑनलाइन रेंट एग्रीमेंट पंजीकरण और सिविल/पारिवारिक मामलों में सटीक कानूनी सहायता।',
      pillars: [
        { title: 'टाइटल जांच', desc: '30-वर्षीय सर्च रिपोर्ट व 7/12 सत्यापन' },
        { title: 'कानूनी ड्राफ्टिंग', desc: 'सेल डीड, वसीयत, किराया करार व MoU' },
        { title: 'न्यायालयीन सलाह', desc: 'सिविल, वाणिज्यिक व पारिवारिक मामले' },
      ],
      ctaSchedule: 'परामर्श का समय लें',
      ctaVoice: '24/7 वॉइस परामर्श डेस्क',
      ctaServices: 'सभी सेवाएँ देखें',
      complianceNote: 'बार काउंसिल ऑफ इंडिया के मानकों के अनुरूप। पूर्व-निर्धारित समय द्वारा ही परामर्श।',
      cardBadge: 'कार्यालय · विश्रांतवाड़ी, पुणे',
      cardQualification: 'B.A. LL.B. · अधिवक्ता (हाई कोर्ट व जिला न्यायालय)',
      cardAddressLabel: 'कार्यालय पता',
      cardAddressValue: 'शॉप नं. 1, सर्वे नं. 113/2, जेजे कॉम्प्लेक्स के पास, आलंदी रोड, विश्रांतवाड़ी, पुणे – 411015',
      cardContactLabel: 'कार्यालय संपर्क',
      cardFocusLabel: 'मुख्य कार्यक्षेत्र',
      cardFocusValue: 'प्रॉपर्टी टाइटल सर्च · डीड रजिस्ट्रेशन · रेंट एग्रीमेंट · सिविल सलाह',
      cardPreBooking: 'पूर्व बुकिंग आवश्यक',
      cardRequestAppt: 'अपॉइंटमेंट अनुरोध',
    },
    home: {
      whyChoose: [
        {
          title: 'सीधा अधिवक्ता मार्गदर्शन',
          desc: 'आपके कानूनी दस्तावेज़ों और मामलों की समीक्षा किसी मध्यस्थ के बजाय सीधे एड. नीलम करडिले द्वारा की जाती है।',
        },
        {
          title: 'गहन टाइटल ड्यू डिलिजेंस',
          desc: 'पुणे और उपनगरीय सब-रजिस्ट्रार कार्यालयों में 7/12 उतारा, इंडेक्स II और 30-वर्षीय स्वामित्व श्रृंखला की सटीक जांच।',
        },
        {
          title: 'पारदर्शी और नैतिक कार्यप्रणाली',
          desc: 'सरल भाषा में कानूनी सलाह, वास्तविक समय-सीमा और बार काउंसिल मानकों के अनुसार स्पष्ट शुल्क जानकारी।',
        },
      ],
      contactEyebrowLeft: 'कार्यालय अपॉइंटमेंट',
      contactEyebrowRight: 'विश्रांतवाड़ी, पुणे',
      contactTitle: 'परामर्श या पूछताछ के लिए संपर्क करें',
      contactSubtitle:
        'ऑनलाइन पूछताछ दर्ज करें या विश्रांतवाड़ी, पुणे स्थित हमारे कार्यालय में व्यक्तिगत भेंट का समय तय करें।',
    },
    about: {
      eyebrow: 'कार्यशैली एवं अनुभव',
      heading: 'निष्ठा, स्पष्टता और नैतिकता पर आधारित समर्पित विधिक सेवा',
      p1Prefix: '',
      p1Name: 'एड. नीलम करडिले',
      p1Suffix:
        ' पुणे, महाराष्ट्र में कार्यरत स्वतंत्र अधिवक्ता हैं। विश्रांतवाड़ी स्थित अपने कार्यालय से वे प्रॉपर्टी टाइटल सर्च रिपोर्ट, कन्वेयंस डीड पंजीकरण, ऑनलाइन लीव एंड लाइसेंस (रेंट एग्रीमेंट), सिविल विवाद सलाह और फैमिली कोर्ट मामलों में सेवाएँ प्रदान करती हैं।',
      p2: 'चाहे रियल एस्टेट खरीद से पहले टाइटल की जांच हो या वाणिज्यिक अनुबंध तैयार करना हो, हमारा कार्यालय सटीकता और स्पष्ट संवाद को प्राथमिकता देता है ताकि अनावश्यक मुकदमेबाजी से बचा जा सके।',
      principles: [
        {
          title: 'सूक्ष्म दस्तावेज़ जांच',
          desc: 'संपत्ति निवेश की सुरक्षा के लिए 7/12 उतारा, इंडेक्स II और 30-वर्षीय डीड श्रृंखला का गहन सत्यापन।',
        },
        {
          title: 'पारदर्शी विधिक सलाह',
          desc: 'बिना किसी जटिल शब्दावली के स्पष्ट कानूनी जोखिम आकलन, समय-सीमा और शुल्क जानकारी।',
        },
        {
          title: 'पूर्ण गोपनीयता',
          desc: 'सभी मुवक्किल दस्तावेज़ों, वित्तीय अभिलेखों और पारिवारिक मामलों की पूर्ण गोपनीयता।',
        },
        {
          title: 'BCI नैतिक अनुपालन',
          desc: 'बार काउंसिल ऑफ इंडिया के नियमों का पूर्ण पालन और विवाद-पूर्व समाधान को प्राथमिकता।',
        },
      ],
      readMore: 'पूर्ण परिचय व योग्यताएँ पढ़ें',
      scheduleMeeting: 'व्यक्तिगत भेंट का समय लें →',
      imageTitle: 'विधिक कार्यालय एवं पुस्तकालय',
      imageSub: 'एड. नीलम करडिले · B.A. LL.B.',
      barCouncilLabel: 'बार काउंसिल',
      barCouncilValue: 'महाराष्ट्र व गोवा',
      location: 'विश्रांतवाड़ी, पुणे',
      experience: '12+ वर्ष अनुभव',
    },
    services: {
      eyebrowLeft: 'कार्यक्षेत्र',
      eyebrowRight: 'पुणे विधिक सेवाएँ',
      heading: 'कानूनी सेवाएँ एवं विशेषज्ञता क्षेत्र',
      subheading:
        'स्पष्ट श्रेणियों में व्यवस्थित विधिक सेवाएँ। भारतीय कानून के तहत आपके अधिकारों की सुरक्षा के लिए प्रत्येक मामले की व्यक्तिगत जांच की जाती है।',
      viewAll: 'सभी 20 सेवाएँ देखें',
      checkDocuments: 'दस्तावेज़ देखें',
      inquire: 'पूछताछ करें',
      cardLocation: 'पुणे',
      legalNoticeTitle: 'विधिक सूचना:',
      legalNoticeBody:
        'ऊपर दिया गया विवरण केवल सामान्य जानकारी के लिए है। भारतीय कानून अधिवक्ताओं को किसी निश्चित न्यायिक परिणाम की गारंटी देने की अनुमति नहीं देता।',
      allServicesLabel: 'सभी कानूनी सेवाएँ',
    },
    checklist: {
      badge: 'दस्तावेज़ तैयारी सहायक',
      heading: 'परामर्श से पहले अपने दस्तावेज़ तैयार रखें',
      subheading:
        'पुणे में सब-रजिस्ट्रार कार्यालयों या न्यायालयों में सुचारू प्रक्रिया के लिए आवश्यक मानक दस्तावेज़ देखने हेतु नीचे सेवा चुनें।',
      selectPrompt: 'कानूनी सेवा चुनें:',
      requiredDocsTitle: 'आवश्यक दस्तावेज़ों की सूची',
      tipText: 'जहाँ लागू हो, मूल दस्तावेज़ों के साथ दो स्व-सत्यापित प्रतियाँ साथ लाएँ।',
    },
    contact: {
      formTitle: 'विधिक पूछताछ दर्ज करें',
      formSubtitle: 'कृपया अपना संपर्क विवरण और मामले का संक्षिप्त विवरण साझा करें।',
      fullName: 'पूरा नाम *',
      fullNamePlaceholder: 'जैसे: राजेश देशमुख',
      phone: 'मोबाइल नंबर *',
      phonePlaceholder: 'जैसे: 9822488256',
      email: 'ईमेल पता (वैकल्पिक)',
      emailPlaceholder: 'जैसे: name@example.com',
      service: 'आवश्यक कानूनी सेवा *',
      preferredMethod: 'संपर्क का पसंदीदा माध्यम',
      methods: ['फोन कॉल', 'व्हाट्सएप', 'कार्यालय भेंट', 'ईमेल'],
      description: 'मामले का संक्षिप्त विवरण *',
      descriptionPlaceholder: 'अपनी संपत्ति, करार या कानूनी प्रश्न का संक्षिप्त विवरण लिखें...',
      consent:
        'मैं स्वीकार करता/करती हूँ कि यह पूछताछ केवल जानकारी के लिए है और इससे बार काउंसिल ऑफ इंडिया के नियमों के तहत अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता।',
      submitBtn: 'पूछताछ भेजें',
      submittingBtn: 'भेजा जा रहा है...',
      successTitle: 'आपकी पूछताछ सफलतापूर्वक दर्ज हो गई है',
      refCode: 'संदर्भ क्रमांक:',
      officeCardTitle: 'कार्यालय का पता व समय',
      addressLabel: 'कार्यालय पता',
      addressValue: 'शॉप नं. 1, सर्वे नं. 113/2, जेजे कॉम्प्लेक्स के पास, आलंदी रोड, विश्रांतवाड़ी, पुणे – 411015',
      hoursLabel: 'परामर्श समय',
      hoursValue: 'सोमवार – शनिवार · सुबह 10:00 – रात 8:00 (अपॉइंटमेंट द्वारा)',
      phoneLabel: 'सीधा दूरभाष',
      emailLabel: 'आधिकारिक ईमेल',
      mapsBtn: 'गूगल मैप्स में खोलें',
    },
    faq: {
      eyebrow: 'सामान्य प्रश्न',
      heading: 'अक्सर पूछे जाने वाले प्रश्न',
      subheading: 'परामर्श, संपत्ति सत्यापन, किराया करार और कार्यालय प्रक्रिया से जुड़े स्पष्ट उत्तर।',
      viewAll: 'सभी प्रश्न देखें',
      stillHaveQuestions: 'क्या आपके मामले से जुड़ा कोई विशेष प्रश्न है?',
      contactUsBtn: 'कार्यालय से संपर्क करें',
    },
    footer: {
      aboutText:
        'विश्रांतवाड़ी, पुणे में स्थित व्यावसायिक विधिक कार्यालय। कानूनी परामर्श, संपत्ति जांच, टाइटल सत्यापन, करार ड्राफ्टिंग और न्यायालयीन सहायता।',
      officeLabel: 'कार्यालय:',
      officeValue: 'विश्रांतवाड़ी, पुणे',
      jurisdictionLabel: 'न्यायिक क्षेत्र:',
      jurisdictionValue: 'पुणे जिला व उपनगरीय न्यायालय',
      quickNavTitle: 'त्वरित लिंक',
      practiceTitle: 'प्रमुख सेवाएँ',
      officeInfoTitle: 'कार्यालय जानकारी',
      openMaps: 'गूगल मैप्स में खोलें',
      bciTitle: 'वैधानिक सूचना – बार काउंसिल ऑफ इंडिया नियम 36',
      viewBci: 'पूर्ण बार काउंसिल सूचना देखें',
      bciBody:
        'बार काउंसिल ऑफ इंडिया के नियमों के अनुसार अधिवक्ताओं को विज्ञापन या कार्य की याचना करने की अनुमति नहीं है। इस वेबसाइट की सामग्री केवल उपयोगकर्ता के स्वैच्छिक अनुरोध पर सामान्य जानकारी के लिए है और इसे कानूनी सलाह नहीं माना जाना चाहिए।',
      rights: 'एड. नीलम करडिले – अधिवक्ता कार्यालय, पुणे। सर्वाधिकार सुरक्षित।',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम व अस्वीकरण',
      advocateDesk: 'अधिवक्ता डेस्क',
    },
  },
  mr: {
    brand: {
      name: 'अ‍ॅड. नीलम कर्डिले',
      subtitle: 'वकील कार्यालय · पुणे',
      topBar: 'विश्रांतवाडी, पुणे येथील वकील कार्यालय · कायदेशीर दस्तऐवज व सल्लामसलत',
      voiceIntake: '२४/७ व्हॉईस मदत',
      bciNotice: 'BCI सूचना',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'माहिती',
      services: 'सेवा',
      contact: 'संपर्क',
      faq: 'नेहमीचे प्रश्न',
      voiceConsultation: 'व्हॉईस सल्लामसलत',
      scheduleAppointment: 'भेटीची वेळ घ्या',
    },
    hero: {
      chipOffice: 'वकील कार्यालय · विश्रांतवाडी, पुणे',
      chipRegd: 'बार कौन्सिल नोंदणीकृत',
      headlinePart1: 'अधिकृत कायदेशीर मार्गदर्शन.',
      headlinePart2: 'तत्परता, स्पष्टता आणि सचोटी.',
      leadPrefix: 'स्वागत आहे',
      leadName: 'अ‍ॅड. नीलम कर्डिले (B.A. LL.B.)',
      leadSuffix:
        ' यांच्या कायदेशीर कार्यालयात. पुणे जिल्हा व सत्र न्यायालय तसेच मुंबई उच्च न्यायालयातील कामकाजासह मालमत्तेची टायटल तपासणी, कायदेशीर करार व दस्तऐवज लेखन, ऑनलाइन भाडेकरार नोंदणी आणि दिवाणी/कौटुंबिक प्रकरणांत मार्गदर्शन.',
      pillars: [
        { title: 'टायटल तपासणी', desc: '३०-वर्षांचा सर्च रिपोर्ट व ७/१२ पडताळणी' },
        { title: 'कायदेशीर मसुदा', desc: 'खरेदीखत, मृत्युपत्र, भाडेकरार व MoU' },
        { title: 'न्यायालयीन सल्ला', desc: 'दिवाणी, व्यावसायिक व कौटुंबिक प्रकरणे' },
      ],
      ctaSchedule: 'सल्लामसलतीची वेळ घ्या',
      ctaVoice: '२४/७ व्हॉईस सल्ला डेस्क',
      ctaServices: 'सर्व सेवा पहा',
      complianceNote: 'बार कौन्सिल ऑफ इंडियाच्या नियमांनुसार. पूर्वनियोजित वेळेनुसारच सल्लामसलत.',
      cardBadge: 'कार्यालय · विश्रांतवाडी, पुणे',
      cardQualification: 'B.A. LL.B. · वकील (उच्च न्यायालय व जिल्हा न्यायालय)',
      cardAddressLabel: 'कार्यालयाचा पत्ता',
      cardAddressValue: 'शॉप क्र. १, सर्व्हे क्र. ११३/२, जेजे कॉम्प्लेक्स जवळ, आळंदी रोड, विश्रांतवाडी, पुणे – ४११०१५',
      cardContactLabel: 'कार्यालय संपर्क',
      cardFocusLabel: 'प्रमुख कार्यक्षेत्र',
      cardFocusValue: 'टायटल सर्च · दस्त नोंदणी · भाडेकरार · दिवाणी सल्ला',
      cardPreBooking: 'पूर्वनोंदणी आवश्यक',
      cardRequestAppt: 'भेटीची विनंती करा',
    },
    home: {
      whyChoose: [
        {
          title: 'थेट वकीलांचे मार्गदर्शन',
          desc: 'तुमची कायदेशीर कागदपत्रे व प्रकरणे मध्यस्थांऐवजी थेट अ‍ॅड. नीलम कर्डिले स्वतः तपासतात.',
        },
        {
          title: 'सखोल टायटल ड्यू डिलिजन्स',
          desc: 'पुणे व उपनगरातील दुय्यम निबंधक कार्यालयांमध्ये ७/१२ उतारा, इंडेक्स II आणि ३०-वर्षांच्या मालकी साखळीची काटेकोर तपासणी.',
        },
        {
          title: 'पारदर्शक व नैतिक कार्यपद्धती',
          desc: 'सोप्या भाषेत कायदेशीर सल्ला, वास्तववादी कालमर्यादा आणि बार कौन्सिलच्या मानकांनुसार स्पष्ट शुल्क रचना.',
        },
      ],
      contactEyebrowLeft: 'कार्यालय भेटी',
      contactEyebrowRight: 'विश्रांतवाडी, पुणे',
      contactTitle: 'सल्लामसलत किंवा चौकशीसाठी संपर्क साधा',
      contactSubtitle:
        'ऑनलाइन चौकशी नोंदवा किंवा विश्रांतवाडी, पुणे येथील आमच्या कार्यालयात प्रत्यक्ष भेटीची वेळ निश्चित करा.',
    },
    about: {
      eyebrow: 'कार्यपद्धती व अनुभव',
      heading: 'तत्परता, स्पष्टता आणि नीतिमत्तेवर आधारित समर्पित कायदेशीर सेवा',
      p1Prefix: '',
      p1Name: 'अ‍ॅड. नीलम कर्डिले',
      p1Suffix:
        ' या पुणे, महाराष्ट्र येथे कार्यरत स्वतंत्र वकील आहेत. विश्रांतवाडी येथील कार्यालयातून त्या मालमत्ता टायटल सर्च रिपोर्ट, खरेदीखत नोंदणी, ऑनलाइन लिव्ह अँड लायसन्स (भाडेकरार), दिवाणी वाद मार्गदर्शन आणि कौटुंबिक न्यायालयातील प्रकरणांत सेवा देतात.',
      p2: 'स्थावर मालमत्ता खरेदीपूर्वीची टायटल तपासणी असो वा व्यावसायिक करार, अनावश्यक न्यायालयीन वाद टाळून पक्षकारांच्या हक्कांचे संरक्षण करणे हे आमच्या कार्यालयाचे प्राधान्य आहे.',
      principles: [
        {
          title: 'काटेकोर तपासणी',
          desc: 'मालमत्ता गुंतवणुकीच्या सुरक्षिततेसाठी ७/१२ उतारा, इंडेक्स II आणि ३०-वर्षांच्या दस्तांची सखोल पडताळणी.',
        },
        {
          title: 'पारदर्शक सल्ला',
          desc: 'क्लिष्ट कायदेशीर शब्दांशिवाय स्पष्ट जोखीम मूल्यांकन, प्रक्रिया कालावधी आणि शुल्क माहिती.',
        },
        {
          title: 'कठोर गोपनीयता',
          desc: 'पक्षकारांची सर्व कागदपत्रे, आर्थिक नोंदी आणि कौटुंबिक बाबींची संपूर्ण गोपनीयता.',
        },
        {
          title: 'BCI नैतिक पालन',
          desc: 'बार कौन्सिल ऑफ इंडियाच्या नियमांचे पूर्ण पालन आणि न्यायालयपूर्व तोडग्यास प्राधान्य.',
        },
      ],
      readMore: 'संपूर्ण परिचय व पात्रता वाचा',
      scheduleMeeting: 'प्रत्यक्ष भेटीची वेळ घ्या →',
      imageTitle: 'कायदेशीर कार्यालय व ग्रंथालय',
      imageSub: 'अ‍ॅड. नीलम कर्डिले · B.A. LL.B.',
      barCouncilLabel: 'बार कौन्सिल',
      barCouncilValue: 'महाराष्ट्र व गोवा',
      location: 'विश्रांतवाडी, पुणे',
      experience: '१२+ वर्षे अनुभव',
    },
    services: {
      eyebrowLeft: 'कार्यक्षेत्र',
      eyebrowRight: 'पुणे कायदेशीर सेवा',
      heading: 'कायदेशीर सेवा व कार्यक्षेत्रे',
      subheading:
        'स्पष्ट गटांमध्ये विभागलेल्या कायदेशीर सेवा. भारतीय कायद्यानुसार तुमच्या हक्कांचे रक्षण करण्यासाठी प्रत्येक प्रकरणाची स्वतंत्र तपासणी केली जाते.',
      viewAll: 'सर्व २० सेवा पहा',
      checkDocuments: 'कागदपत्रे पहा',
      inquire: 'चौकशी करा',
      cardLocation: 'पुणे',
      legalNoticeTitle: 'कायदेशीर सूचना:',
      legalNoticeBody:
        'वरील माहिती केवळ सामान्य मार्गदर्शनासाठी आहे. भारतीय कायद्यानुसार वकील कोणत्याही ठराविक न्यायालयीन निकालाची हमी देऊ शकत नाहीत.',
      allServicesLabel: 'सर्व कायदेशीर सेवा',
    },
    checklist: {
      badge: 'कागदपत्रे तयारी सहाय्यक',
      heading: 'सल्लामसलतीपूर्वी तुमची कागदपत्रे तयार ठेवा',
      subheading:
        'पुण्यातील दुय्यम निबंधक कार्यालये किंवा न्यायालयांमध्ये सुरळीत कामकाजासाठी आवश्यक मानक कागदपत्रे पाहण्यासाठी खालील सेवा निवडा.',
      selectPrompt: 'कायदेशीर सेवा निवडा:',
      requiredDocsTitle: 'आवश्यक कागदपत्रांची यादी',
      tipText: 'आवश्यक असल्यास मूळ कागदपत्रांसोबत दोन स्व-साक्षांकित छायाप्रती सोबत आणा.',
    },
    contact: {
      formTitle: 'कायदेशीर चौकशी नोंदवा',
      formSubtitle: 'कृपया तुमचा संपर्क तपशील आणि प्रकरणाचा थोडक्यात आशय भरा.',
      fullName: 'पूर्ण नाव *',
      fullNamePlaceholder: 'उदा. राजेश देशमुख',
      phone: 'मोबाईल क्रमांक *',
      phonePlaceholder: 'उदा. 9822488256',
      email: 'ईमेल पत्ता (ऐच्छिक)',
      emailPlaceholder: 'उदा. name@example.com',
      service: 'आवश्यक कायदेशीर सेवा *',
      preferredMethod: 'संपर्काचा पसंतीचा मार्ग',
      methods: ['फोन कॉल', 'व्हॉट्सअ‍ॅप', 'प्रत्यक्ष कार्यालय भेट', 'ईमेल'],
      description: 'प्रकरणाचा थोडक्यात तपशील *',
      descriptionPlaceholder: 'तुमची मालमत्ता, करार किंवा कायदेशीर प्रश्नाबद्दल थोडक्यात माहिती लिहा...',
      consent:
        'मी मान्य करतो/करते की ही चौकशी केवळ माहितीच्या देवाणघेवाणीसाठी असून बार कौन्सिल ऑफ इंडियाच्या नियमांनुसार यामुळे वकील-पक्षकार संबंध निर्माण होत नाही.',
      submitBtn: 'चौकशी पाठवा',
      submittingBtn: 'पाठवत आहे...',
      successTitle: 'तुमची चौकशी यशस्वीरित्या नोंदवली गेली',
      refCode: 'संदर्भ क्रमांक:',
      officeCardTitle: 'कार्यालयाचा पत्ता व वेळ',
      addressLabel: 'कार्यालय पत्ता',
      addressValue: 'शॉप क्र. १, सर्व्हे क्र. ११३/२, जेजे कॉम्प्लेक्स जवळ, आळंदी रोड, विश्रांतवाडी, पुणे – ४११०१५',
      hoursLabel: 'सल्लामसलत वेळ',
      hoursValue: 'सोमवार – शनिवार · सकाळी १०:०० – रात्री ८:०० (पूर्वनोंदणीद्वारे)',
      phoneLabel: 'थेट दूरध्वनी',
      emailLabel: 'अधिकृत ईमेल',
      mapsBtn: 'गुगल मॅप्सवर पहा',
    },
    faq: {
      eyebrow: 'नेहमीचे प्रश्न',
      heading: 'वारंवार विचारले जाणारे प्रश्न',
      subheading: 'सल्लामसलत, मालमत्ता पडताळणी, भाडेकरार आणि कार्यालयीन प्रक्रियेबाबत स्पष्ट उत्तरे.',
      viewAll: 'सर्व प्रश्न पहा',
      stillHaveQuestions: 'तुमच्या प्रकरणाबाबत काही विशेष प्रश्न आहेत का?',
      contactUsBtn: 'कार्यालयाशी संपर्क साधा',
    },
    footer: {
      aboutText:
        'विश्रांतवाडी, पुणे येथे स्थित व्यावसायिक कायदेशीर कार्यालय. कायदेशीर सल्लामसलत, मालमत्ता तपासणी, टायटल पडताळणी, करार लेखन आणि न्यायालयीन मार्गदर्शन.',
      officeLabel: 'कार्यालय:',
      officeValue: 'विश्रांतवाडी, पुणे',
      jurisdictionLabel: 'कार्यक्षेत्र:',
      jurisdictionValue: 'पुणे जिल्हा व उपनगर न्यायालये',
      quickNavTitle: 'त्वरित दुवे',
      practiceTitle: 'प्रमुख सेवा',
      officeInfoTitle: 'कार्यालय माहिती',
      openMaps: 'गुगल मॅप्सवर पहा',
      bciTitle: 'वैधानिक सूचना – बार कौन्सिल ऑफ इंडिया नियम ३६',
      viewBci: 'पूर्ण बार कौन्सिल सूचना पहा',
      bciBody:
        'बार कौन्सिल ऑफ इंडियाच्या नियमांनुसार वकिलांना जाहिरात करण्याची किंवा कामाची याचना करण्याची परवानगी नाही. या संकेतस्थळावरील मजकूर केवळ वापरकर्त्याच्या स्वेच्छा विनंतीवरून सामान्य माहितीसाठी आहे आणि तो कायदेशीर सल्ला मानू नये.',
      rights: 'अ‍ॅड. नीलम कर्डिले – वकील कार्यालय, पुणे. सर्व हक्क राखीव.',
      privacy: 'गोपनीयता धोरण',
      terms: 'अटी व अस्वीकरण',
      advocateDesk: 'वकील डेस्क',
    },
  },
};
