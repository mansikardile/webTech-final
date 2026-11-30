import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Phone, Mail, MapPin, ExternalLink, ShieldCheck, FileCheck } from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';
import { useLanguage } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

interface FooterProps {
  onOpenDisclaimer?: () => void;
  onOpenVerification?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDisclaimer,
  onOpenVerification,
}) => {
  const currentYear = new Date().getFullYear();
  const { isLight } = useTheme();
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].footer;
  const navT = SITE_TRANSLATIONS[lang].nav;
  const brandT = SITE_TRANSLATIONS[lang].brand;

  return (
    <footer
      className={`relative text-sm overflow-hidden transition-colors duration-300 ${isLight
        ? 'bg-slate-50 text-slate-600 border-t border-slate-200'
        : 'bg-gradient-to-b from-[#070F1E] to-[#040a14] text-slate-400'
        }`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>

      {/* Ambient glow */}
      {!isLight && (
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-amber-500/[0.02] rounded-full blur-[120px] pointer-events-none"></div>
      )}

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-18 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Office Profile */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center ${isLight
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-amber-500/15 text-amber-400'
                  }`}
              >
                <Scale className="w-5 h-5" />
              </div>
              <span className={`text-lg font-serif font-bold tracking-wide ${isLight ? 'text-[#0A192F]' : 'text-white'}`}>
                {brandT.name}
              </span>
            </div>
            <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
              {t.aboutText}
            </p>
            <div className={`pt-1 text-xs space-y-1.5 ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
              <p>{t.officeLabel} <span className={isLight ? 'text-slate-800 font-medium' : 'text-slate-300'}>{t.officeValue}</span></p>
              <p>{t.jurisdictionLabel} <span className={isLight ? 'text-slate-800 font-medium' : 'text-slate-300'}>{t.jurisdictionValue}</span></p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className={`text-[11px] font-semibold uppercase tracking-[0.15em] ${isLight ? 'text-amber-800' : 'text-amber-400/80'}`}>
              {t.quickNavTitle}
            </h4>
            <ul className={`space-y-2.5 text-xs ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
              {[
                { to: '/', label: navT.home },
                { to: '/about', label: navT.about },
                { to: '/services', label: navT.services },
                { to: '/contact', label: navT.contact },
                { to: '/faq', label: navT.faq },
                { to: '/disclaimer-privacy', label: t.terms },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`transition-colors inline-flex items-center gap-1.5 group ${isLight ? 'hover:text-[#0A192F]' : 'hover:text-white'
                      }`}
                  >
                    <span className={`w-0 h-px group-hover:w-2 transition-all ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`}></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="space-y-4">
            <h4 className={`text-[11px] font-semibold uppercase tracking-[0.15em] ${isLight ? 'text-amber-800' : 'text-amber-400/80'}`}>
              Key Practice Focus
            </h4>
            <ul className={`space-y-2.5 text-xs ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
              {(lang === 'hi'
                ? [
                  { to: '/services?cat=property-law', label: 'प्रॉपर्टी टाइटल सत्यापन' },
                  { to: '/services?cat=legal-drafting', label: 'सेल डीड व दस्तावेज' },
                  { to: '/services?cat=registration-tenancy', label: 'ऑनलाइन रेंट एग्रीमेंट' },
                  { to: '/services?cat=civil-family', label: 'उत्तराधिकार व विवाह प्रमाणपत्र' },
                  { to: '/services?cat=consultation-advisory', label: 'सोसाइटी व विधिक सलाह' },
                ]
                : lang === 'mr'
                  ? [
                    { to: '/services?cat=property-law', label: 'मालमत्ता टायटल पडताळणी' },
                    { to: '/services?cat=legal-drafting', label: 'खरेदीखत व दस्तऐवज' },
                    { to: '/services?cat=registration-tenancy', label: 'ऑनलाइन भाडेकरार' },
                    { to: '/services?cat=civil-family', label: 'वारसा व विवाह प्रमाणपत्र' },
                    { to: '/services?cat=consultation-advisory', label: 'सोसायटी व कायदेशीर सल्ला' },
                  ]
                  : [
                    { to: '/services?cat=property-law', label: 'Property Title Verification' },
                    { to: '/services?cat=legal-drafting', label: 'Sale Deeds & Documentation' },
                    { to: '/services?cat=registration-tenancy', label: 'Online Rent Agreements' },
                    { to: '/services?cat=civil-family', label: 'Succession & Marriage Certificates' },
                    { to: '/services?cat=consultation-advisory', label: 'Housing & Legal Advisory' },
                  ]
              ).map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`transition-colors inline-flex items-center gap-1.5 group ${isLight ? 'hover:text-[#0A192F]' : 'hover:text-white'
                      }`}
                  >
                    <span className={`w-0 h-px group-hover:w-2 transition-all ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`}></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-4">
            <h4 className={`text-[11px] font-semibold uppercase tracking-[0.15em] ${isLight ? 'text-amber-800' : 'text-amber-400/80'}`}>
              Office Information
            </h4>
            <address className={`not-italic text-xs space-y-3.5 ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
              <div className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${isLight ? 'bg-white border-slate-200' : 'bg-white/[0.03] border-white/[0.05]'
                    }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400/70'}`} />
                </div>
                <span className="leading-relaxed">
                  {lang === 'hi'
                    ? 'शॉप नं. 1, सर्वे नं. 113/2, JJ कॉम्प्लेक्स के पास, आलंदी रोड, विश्रांतवाड़ी, पुणे, महाराष्ट्र।'
                    : lang === 'mr'
                      ? 'शॉप क्र. १, सर्व्हे क्र. ११३/२, JJ कॉम्प्लेक्स जवळ, आळंदी रोड, विश्रांतवाडी, पुणे, महाराष्ट्र.'
                      : 'Shop No. 1, Survey No. 113/2, Near JJ Complex, Alandi Road, Vishrantwadi, Pune, Maharashtra.'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${isLight ? 'bg-white border-slate-200' : 'bg-white/[0.03] border-white/[0.05]'
                    }`}
                >
                  <Phone className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400/70'}`} />
                </div>
                <div className="flex flex-col font-mono text-xs gap-0.5">
                  <a href="tel:+919822488256" className={`transition-colors ${isLight ? 'hover:text-[#0A192F]' : 'hover:text-white'}`}>+91 9822488256</a>
                  <a href="tel:+919922908954" className={`transition-colors ${isLight ? 'hover:text-[#0A192F]' : 'hover:text-white'}`}>+91 9922908954</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${isLight ? 'bg-white border-slate-200' : 'bg-white/[0.03] border-white/[0.05]'
                    }`}
                >
                  <Mail className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400/70'}`} />
                </div>
                <a
                  href="mailto:neelamkardile10@gmail.com"
                  className={`transition-colors break-all text-xs ${isLight ? 'hover:text-[#0A192F]' : 'hover:text-white'}`}
                >
                  neelamkardile10@gmail.com
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="https://maps.google.com/?q=Vishrantwadi+Pune+Shop+No+1+Survey+No+113/2+Near+JJ+Complex+Alandi+Road"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${isLight ? 'text-amber-700 hover:text-amber-800' : 'text-amber-400/80 hover:text-amber-300'
                    }`}
                >
                  <span>{t.openMaps}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bar Council Disclaimer */}
        <div className={`mt-14 pt-8 border-t ${isLight ? 'border-slate-200' : 'border-white/[0.04]'}`}>
          <div
            className={`p-5 rounded-2xl border text-[11px] leading-relaxed space-y-2.5 ${isLight
              ? 'bg-white border-slate-200 text-slate-600'
              : 'bg-white/[0.02] border-white/[0.04] text-slate-500'
              }`}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className={`font-semibold flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-slate-300'}`}>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${isLight ? 'bg-amber-50' : 'bg-amber-500/10'}`}>
                  <ShieldCheck className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                </div>
                {t.bciTitle}
              </span>
              {onOpenDisclaimer && (
                <button
                  type="button"
                  onClick={onOpenDisclaimer}
                  className={`underline underline-offset-2 transition-colors cursor-pointer ${isLight ? 'text-amber-700 hover:text-amber-900' : 'text-amber-400/80 hover:text-amber-300'
                    }`}
                >
                  {t.viewBci}
                </button>
              )}
            </div>
            <p>
              {t.bciBody}
            </p>
          </div>
        </div>

        {/* Bottom copyright strip */}
        <div
          className={`mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 ${isLight ? 'border-slate-200' : 'border-white/[0.04]'
            }`}
        >
          <p>© {currentYear} {t.rights}</p>

          <div className="flex items-center gap-4 flex-wrap">
            <Link to="/disclaimer-privacy" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-slate-300'}`}>
              {t.privacy}
            </Link>
            <span className={`w-1 h-1 rounded-full ${isLight ? 'bg-slate-300' : 'bg-slate-700'}`}></span>
            <Link to="/disclaimer-privacy" className={`transition-colors ${isLight ? 'hover:text-slate-900' : 'hover:text-slate-300'}`}>
              {t.terms}
            </Link>
            <span className={`w-1 h-1 rounded-full ${isLight ? 'bg-slate-300' : 'bg-slate-700'}`}></span>
            <Link
              to="/admin"
              className={`transition-colors flex items-center gap-1 font-medium ${isLight ? 'text-amber-700 hover:text-amber-900' : 'text-amber-400/70 hover:text-amber-300'
                }`}
            >
              <span>{t.advocateDesk}</span>
            </Link>
            {onOpenVerification && (
              <>
                <span className={`w-1 h-1 rounded-full ${isLight ? 'bg-slate-300' : 'bg-slate-700'}`}></span>
                <button
                  type="button"
                  onClick={onOpenVerification}
                  className={`flex items-center gap-1 cursor-pointer transition-colors ${isLight ? 'text-amber-700/80 hover:text-amber-900' : 'text-amber-400/60 hover:text-amber-300'
                    }`}
                >
                  <FileCheck className="w-3 h-3" />
                  <span>{lang === 'hi' ? 'लॉन्च चेकलिस्ट' : lang === 'mr' ? 'लाँच चेकलिस्ट' : 'Launch Checklist'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
