import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Phone, Menu, X, ShieldCheck, Sun, Moon, Globe } from 'lucide-react';
import { useTheme } from '@/shared/ThemeContext';
import { useLanguage, SiteLang } from '@/shared/LanguageContext';
import { SITE_TRANSLATIONS } from '@/shared/i18n/siteTranslations';

interface NavbarProps {
  onOpenDisclaimer?: () => void;
  onOpenVerification?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDisclaimer,
  onOpenVerification,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isLight, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.contact, path: '/contact' },
    { label: t.nav.faq, path: '/faq' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-500 ${isScrolled
        ? 'glass-nav shadow-lg shadow-black/[0.04] border-b border-slate-200/60'
        : 'bg-white/80 backdrop-blur-md border-b border-slate-200/40'
        }`}
    >
      {/* Top micro-bar: Elevated informational strip */}
      <div
        className={`text-[11px] py-1.5 px-4 sm:px-8 border-b transition-colors duration-300 ${isLight
          ? 'bg-slate-100 text-slate-600 border-slate-200'
          : 'bg-[#070F1E] text-slate-300 border-amber-500/15'
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className={`inline-flex rounded-full h-1.5 w-1.5 shrink-0 ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`}></span>
            <span className={`truncate ${isLight ? 'text-slate-700 font-medium' : 'text-slate-300/90'}`}>
              {t.brand.topBar}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/#retell-voice-agent"
              className={`transition-colors flex items-center gap-1.5 font-medium ${isLight ? 'text-amber-700 hover:text-amber-900' : 'text-amber-400 hover:text-amber-300'
                }`}
            >
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">{t.brand.voiceIntake}</span>
            </a>
            <a
              href="tel:+919822488256"
              className={`transition-colors flex items-center gap-1.5 ${isLight ? 'text-slate-600 hover:text-slate-900' : 'hover:text-amber-300'
                }`}
            >
              <Phone className={`w-3 h-3 ${isLight ? 'text-amber-700/70' : 'text-amber-400/70'}`} />
              <span className="hidden sm:inline font-mono text-[11px]">+91 9822488256</span>
            </a>
            {onOpenDisclaimer && (
              <button
                type="button"
                onClick={onOpenDisclaimer}
                className={`transition-colors text-[11px] flex items-center gap-1 cursor-pointer ${isLight ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-amber-300'
                  }`}
              >
                <ShieldCheck className={`w-3 h-3 ${isLight ? 'text-amber-700/70' : 'text-amber-400/70'}`} />
                <span className="hidden lg:inline">{t.brand.bciNotice}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 text-slate-900 whitespace-nowrap shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A192F] to-[#1a2f4f] flex items-center justify-center text-amber-400 shadow-md group-hover:shadow-amber-500/10 transition-all duration-300 group-hover:scale-105">
            <Scale className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] sm:text-[17px] font-serif font-bold tracking-tight text-slate-900 group-hover:text-[#0A192F] transition-colors leading-tight">
              {t.brand.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
              {t.brand.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-500" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-300 ${isActive(link.path)
                ? 'text-[#0A192F] font-semibold bg-slate-100/80'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
            >
              {link.label}
              {isActive(link.path) && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Global Language Selector */}
          <div
            className="hidden sm:inline-flex items-center p-0.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-medium"
            role="group"
            aria-label="Website Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-700 ml-1.5 mr-1 shrink-0" />
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'mr', label: 'मराठी' },
              ] as { id: SiteLang; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  lang === opt.id
                    ? 'bg-[#0A192F] text-white font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label={isLight ? 'Switch to Navy Dark Theme' : 'Switch to Light Theme'}
            title={isLight ? 'Switch to Navy Dark Theme' : 'Switch to Light Theme'}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-600" />}
          </button>

          <a
            href="/#retell-voice-agent"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-amber-400/95 hover:bg-amber-400 rounded-lg shadow-sm hover:shadow transition-all whitespace-nowrap cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-slate-900" />
            <span>{t.nav.voiceConsultation}</span>
          </a>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-lg shadow-sm hover:shadow transition-all duration-200 whitespace-nowrap border border-slate-700/30"
          >
            {t.nav.scheduleAppointment}
          </Link>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="border-t border-slate-200/60 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive(link.path)
                  ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-[#0A192F] font-semibold border-l-[3px] border-amber-500'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100/80 flex flex-col gap-2">
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5 pl-1">
                <Globe className="w-3.5 h-3.5 text-amber-700" />
                <span>Language</span>
              </span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'en', label: 'English' },
                    { id: 'hi', label: 'हिन्दी' },
                    { id: 'mr', label: 'मराठी' },
                  ] as { id: SiteLang; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                      lang === opt.id ? 'bg-[#0A192F] text-white' : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="/#retell-voice-agent"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-4 py-3 text-xs font-semibold text-[#0A192F] bg-amber-400 hover:bg-amber-300 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.nav.voiceConsultation}</span>
            </a>

            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-4 py-3 text-xs font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-xl shadow-sm transition-colors"
            >
              {t.nav.scheduleAppointment}
            </Link>

            <a
              href="tel:+919822488256"
              className="w-full text-center px-4 py-2.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>Call: +91 9822488256</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
