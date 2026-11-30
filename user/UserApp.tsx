import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/shared/ThemeContext';
import { LanguageProvider } from '@/shared/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BarCouncilDisclaimerModal } from './components/BarCouncilDisclaimerModal';
import { AdvocateVerificationModal } from './components/AdvocateVerificationModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyAndDisclaimerPage } from './pages/PrivacyAndDisclaimerPage';
import { NotFoundPage } from './pages/NotFoundPage';

/**
 * Dedicated Client / User Portal Application
 * Encapsulates public chamber website, services, consultation booking, and Retell AI voice bot.
 */
export const UserApp: React.FC = () => {
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="user-portal-root min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans">
        {/* Top Client Navigation */}
        <Navbar
          onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
          onOpenVerification={() => setIsVerificationOpen(true)}
        />

        {/* Main Content View */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/disclaimer-privacy" element={<PrivacyAndDisclaimerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer
          onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
          onOpenVerification={() => setIsVerificationOpen(true)}
        />

        {/* Bar Council of India Statutory Notice Modal */}
        <BarCouncilDisclaimerModal
          forceOpen={isDisclaimerOpen}
          onClose={() => setIsDisclaimerOpen(false)}
        />

        {/* Pre-Launch Advocate Verification Checklist Modal */}
        <AdvocateVerificationModal
          isOpen={isVerificationOpen}
          onClose={() => setIsVerificationOpen(false)}
        />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
};

export default UserApp;
