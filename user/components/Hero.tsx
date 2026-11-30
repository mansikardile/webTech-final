import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, MapPin, Phone, ArrowRight, FileCheck, CheckCircle2, Shield, Mic } from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';
import { useLanguage, SiteLang } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

const HERO_COPY: Record<
  SiteLang,
  {
    chipLeft: string;
    chipRight: string;
    h1Start: string;
    h1Highlight: string;
    leadPrefix: string;
    leadName: string;
    leadBody: string;
    pillars: { title: string; desc: string }[];
    ctaSchedule: string;
    ctaVoice: string;
    ctaServices: string;
    compliance: string;
    cardBadge: string;
    cardName: string;
    cardRole: string;
    addrLabel: string;
    contactLabel: string;
    focusLabel: string;
    focusVal: string;
    preBooking: string;
    reqAppt: string;
  }
> = {
  en: {
    chipLeft: 'Advocate Office · Vishrantwadi, Pune',
    chipRight: 'Bar Council Regd.',
    h1Start: 'Authoritative Legal Counsel.',
    h1Highlight: 'Diligence, Clarity & Integrity.',
    leadPrefix: 'Welcome to the law practice of',
    leadName: 'Adv. Neelam Kardile (B.A. LL.B.)',
    leadBody:
      '. Providing rigorous property title due diligence, precision drafting of legal deeds and agreements, statutory online rent registrations, and strategic counsel across Pune District & Sessions Courts and Bombay High Court.',
    pillars: [
      { title: 'Title Scrutiny', desc: '30-yr Search & 7/12 Due Diligence' },
      { title: 'Legal Drafting', desc: 'Sale Deeds, Wills, Tenancy & MoUs' },
      { title: 'Court Advisory', desc: 'Civil, Commercial & Family Matters' },
    ],
    ctaSchedule: 'Schedule Consultation',
    ctaVoice: '24/7 Voice Intake Desk',
    ctaServices: 'Explore Practice Areas',
    compliance: 'Compliant with Bar Council of India standards. Consultations by scheduled appointment.',
    cardBadge: 'Office · Vishrantwadi, Pune',
    cardName: 'Adv. Neelam Kardile',
    cardRole: 'B.A. LL.B. · Advocate High Court & District Courts',
    addrLabel: 'Office Address',
    contactLabel: 'Office Contact',
    focusLabel: 'Practice Focus',
    focusVal: 'Property Title Search · Deed Registrations · Rent Agreements · Civil Advisory',
    preBooking: 'Pre-Booking Required',
    reqAppt: 'Request Appointment',
  },
  hi: {
    chipLeft: 'एडवोकेट कार्यालय · विश्रांतवाड़ी, पुणे',
    chipRight: 'बार काउंसिल पंजीकृत',
    h1Start: 'विश्वसनीय कानूनी परामर्श।',
    h1Highlight: 'निष्ठा, स्पष्टता और सटीकता।',
    leadPrefix: 'स्वागत है',
    leadName: 'एड. नीलम करडिले (B.A. LL.B.)',
    leadBody:
      ' के विधिक कार्यालय में। पुणे जिला एवं सत्र न्यायालय तथा बॉम्बे हाई कोर्ट में प्रॉपर्टी टाइटल जांच (7/12 व सर्च रिपोर्ट), विक्रय विलेख व करार ड्राफ्टिंग, ऑनलाइन रेंट एग्रीमेंट रजिस्ट्रेशन और दीवानी व पारिवारिक मामलों में सटीक कानूनी सेवाएं।',
    pillars: [
      { title: 'टाइटल जांच', desc: '30-वर्षीय सर्च रिपोर्ट व 7/12 सत्यापन' },
      { title: 'कानूनी ड्राफ्टिंग', desc: 'सेल डीड, वसीयत, भाड़ा करार व MoU' },
      { title: 'न्यायालयीन परामर्श', desc: 'दीवानी, वाणिज्यिक व पारिवारिक मामले' },
    ],
    ctaSchedule: 'परामर्श समय लें',
    ctaVoice: '24/7 वॉइस सहायता डेस्क',
    ctaServices: 'सभी सेवाएं देखें',
    compliance: 'बार काउंसिल ऑफ इंडिया के मानकों के अनुरूप। पूर्व अपॉइंटमेंट द्वारा परामर्श।',
    cardBadge: 'कार्यालय · विश्रांतवाड़ी, पुणे',
    cardName: 'एड. नीलम करडिले',
    cardRole: 'B.A. LL.B. · एडवोकेट, हाई कोर्ट एवं जिला न्यायालय',
    addrLabel: 'कार्यालय का पता',
    contactLabel: 'कार्यालय संपर्क',
    focusLabel: 'प्रमुख कार्यक्षेत्र',
    focusVal: 'प्रॉपर्टी टाइटल सर्च · डीड रजिस्ट्रेशन · रेंट एग्रीमेंट · सिविल परामर्श',
    preBooking: 'पूर्व बुकिंग आवश्यक',
    reqAppt: 'अपॉइंटमेंट अनुरोध करें',
  },
  mr: {
    chipLeft: 'अ‍ॅडव्होकेट कार्यालय · विश्रांतवाडी, पुणे',
    chipRight: 'बार कौन्सिल नोंदणीकृत',
    h1Start: 'अधिकृत कायदेशीर सल्ला.',
    h1Highlight: 'परिश्रम, स्पष्टता आणि सचोटी.',
    leadPrefix: 'स्वागत आहे',
    leadName: 'अ‍ॅड. नीलम कर्डिले (B.A. LL.B.)',
    leadBody:
      ' यांच्या विधी कार्यालयात. पुणे जिल्हा व सत्र न्यायालय आणि मुंबई उच्च न्यायालयात मालमत्तेचा टायटल सर्च (७/१२ व खरेदीखत तपासणी), कायदेशीर दस्तऐवज ड्राफ्टिंग, ऑनलाइन नोंदणीकृत भाडेकरार तसेच दिवाणी व कौटुंबिक प्रकरणांत मार्गदर्शन.',
    pillars: [
      { title: 'टायटल तपासणी', desc: '३०-वर्षीय सर्च व ७/१२ पडताळणी' },
      { title: 'कायदेशीर मसुदा', desc: 'खरेदीखत, मृत्युपत्र, भाडेकरार व MoU' },
      { title: 'न्यायालयीन सल्ला', desc: 'दिवाणी, व्यावसायिक व कौटुंबिक प्रकरणे' },
    ],
    ctaSchedule: 'सल्लामसलत निश्चित करा',
    ctaVoice: '२४/७ व्हॉईस मदत डेस्क',
    ctaServices: 'सर्व कायदेशीर सेवा पहा',
    compliance: 'बार कौन्सिल ऑफ इंडियाच्या नियमांनुसार. पूर्वनियोजित भेटीद्वारेच सल्लामसलत.',
    cardBadge: 'कार्यालय · विश्रांतवाडी, पुणे',
    cardName: 'अ‍ॅड. नीलम कर्डिले',
    cardRole: 'B.A. LL.B. · अ‍ॅडव्होकेट, उच्च न्यायालय व जिल्हा न्यायालय',
    addrLabel: 'कार्यालयाचा पत्ता',
    contactLabel: 'कार्यालय संपर्क',
    focusLabel: 'प्रमुख कार्यक्षेत्र',
    focusVal: 'टायटल सर्च · दस्त नोंदणी · भाडेकरार · दिवाणी कायदेशीर सल्ला',
    preBooking: 'पूर्वनोंदणी आवश्यक',
    reqAppt: 'अपॉइंटमेंट विनंती करा',
  },
};

export const Hero: React.FC = () => {
  const { isLight } = useTheme();
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].hero;

  return (
    <section
      className={`relative overflow-hidden border-b transition-colors duration-300 ${isLight
        ? 'bg-gradient-to-b from-[#FAF9F6] via-white to-[#F8FAFC] text-slate-900 border-slate-200'
        : 'bg-[#0B132B] text-white border-slate-800'
        }`}
    >
      {/* Subtle architectural atmosphere backdrop */}
      <div
        className={`absolute inset-0 pointer-events-none bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:28px_28px] ${isLight ? 'opacity-25' : 'opacity-20'
          }`}
      ></div>
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-amber-500/[0.04] rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Authoritative Editorial Header & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">

            {/* Jurisdiction & Chamber Metadata Chip */}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-medium ${isLight
                ? 'bg-amber-50/80 border-amber-200/80 text-amber-800'
                : 'bg-white/[0.06] border-white/10 text-amber-300'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`}></span>
              <span className="tracking-wide">{t.chipOffice}</span>
              <span className={isLight ? 'text-amber-300' : 'text-slate-500'}>|</span>
              <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>{t.chipRegd}</span>
            </div>

            {/* Main Editorial Headline */}
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-[1.15] ${isLight ? 'text-[#0A192F]' : 'text-white'
                }`}
            >
              {t.headlinePart1}{' '}
              <span className={isLight ? 'text-amber-700' : 'text-amber-400'}>
                {t.headlinePart2}
              </span>
            </h1>

            {/* Lead Narrative */}
            <p className={`text-base leading-relaxed max-w-2xl font-light ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              {t.leadPrefix}{' '}
              <strong className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white font-medium'}`}>
                {t.leadName}
              </strong>
              {t.leadSuffix}
            </p>

            {/* Core Practice Verification Pillars */}
            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              {t.pillars.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border ${isLight
                    ? 'bg-white border-slate-200/90 shadow-xs'
                    : 'bg-white/[0.03] border-white/[0.06]'
                    }`}
                >
                  <div className={`flex items-center gap-1.5 font-semibold mb-1 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className={`text-[11px] leading-normal ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all ${isLight
                  ? 'text-white bg-[#0A192F] hover:bg-[#112240]'
                  : 'text-slate-950 bg-amber-400 hover:bg-amber-300'
                  }`}
              >
                <span>{t.ctaSchedule}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#retell-voice-agent"
                className={`inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg border transition-all cursor-pointer ${isLight
                  ? 'text-slate-900 bg-amber-50 hover:bg-amber-100 border-amber-200'
                  : 'text-white bg-white/10 hover:bg-white/15 border-white/15'
                  }`}
              >
                <Mic className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                <span>{t.ctaVoice}</span>
              </a>

              <Link
                to="/services"
                className={`inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium transition-colors ${isLight ? 'text-slate-600 hover:text-[#0A192F]' : 'text-slate-300 hover:text-white'
                  }`}
              >
                <span>{t.ctaServices}</span>
              </Link>
            </div>

            {/* Compliance Note */}
            <p className={`text-[11px] flex items-center gap-1.5 pt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              <Shield className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-amber-700/80' : 'text-amber-400/80'}`} />
              <span>{t.complianceNote}</span>
            </p>
          </div>

          {/* Right Column: Executive Chamber Credential Card with Authentic Portrait */}
          <div className="lg:col-span-5">
            <div
              className={`border rounded-xl overflow-hidden transition-colors duration-300 ${isLight
                ? 'bg-white border-slate-200 shadow-xl shadow-slate-200/60'
                : 'bg-[#101B38] border-slate-700/60 shadow-2xl'
                }`}
            >

              {/* Portrait & Advocate Details Header */}
              <div className="relative">
                <div className="h-64 sm:h-72 w-full overflow-hidden bg-slate-900 relative">
                  <img
                    src="/images/advocate_neelam_kardile.jpg"
                    alt="Adv. Neelam Kardile - Advocate Pune"
                    className="w-full h-full object-cover object-top filter brightness-95"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${isLight ? 'from-white' : 'from-[#101B38]'
                      }`}
                  ></div>

                  {/* Status badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-950/75 backdrop-blur-md border border-white/10 text-[11px] text-amber-300 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>{t.cardBadge}</span>
                  </div>
                </div>

                <div className="px-6 pt-2 pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className={`text-xl font-serif font-bold tracking-wide ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                        {SITE_TRANSLATIONS[lang].brand.name}
                      </h2>
                      <p className={`text-xs font-medium ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                        {t.cardQualification}
                      </p>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLight
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-amber-400/10 border-amber-400/20 text-amber-400'
                        }`}
                    >
                      <Scale className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Chamber Details Table */}
              <div className={`px-6 pb-6 pt-3 space-y-3 border-t text-xs ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
                <div className="flex items-start gap-3">
                  <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                  <div>
                    <span className={`font-medium block ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>{t.cardAddressLabel}</span>
                    <span className={`leading-normal text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {t.cardAddressValue}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                  <div>
                    <span className={`font-medium block ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>{t.cardContactLabel}</span>
                    <a
                      href="tel:+919822488256"
                      className={`hover:underline font-mono text-[11px] ${isLight ? 'text-amber-800' : 'text-amber-300'}`}
                    >
                      +91 9822488256
                    </a>
                    <span className="text-slate-400 text-[11px]"> / </span>
                    <a
                      href="tel:+919922908954"
                      className={`hover:underline font-mono text-[11px] ${isLight ? 'text-amber-800' : 'text-amber-300'}`}
                    >
                      +91 9922908954
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileCheck className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                  <div>
                    <span className={`font-medium block ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>{t.cardFocusLabel}</span>
                    <span className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      {t.cardFocusValue}
                    </span>
                  </div>
                </div>

                {/* Consultation link */}
                <div className={`pt-3 border-t flex items-center justify-between text-xs ${isLight ? 'border-slate-100' : 'border-slate-800'}`}>
                  <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{t.cardPreBooking}</span>
                  <Link
                    to="/contact"
                    className={`font-semibold inline-flex items-center gap-1 ${isLight ? 'text-amber-700 hover:text-amber-800' : 'text-amber-400 hover:text-amber-300'
                      }`}
                  >
                    <span>{t.cardRequestAppt}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
