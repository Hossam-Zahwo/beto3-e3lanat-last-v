import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const { t, isRTL } = useLanguage();
  const [modalContent, setModalContent] = useState<'privacy' | 'terms' | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const modalData = {
    privacy: {
      title: t('footer.privacy.title'),
      content: t('footer.privacy.content'),
    },
    terms: {
      title: t('footer.terms.title'),
      content: t('footer.terms.content'),
    },
  };

  return (
    <>
      <footer className="relative overflow-hidden text-white py-16 px-6 md:px-20 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 animate-gradient-move">
        <div className="container mx-auto">
          {/* Top Section */}
          <div className="flex flex-col md:grid md:grid-cols-3 gap-12 mb-12 items-center text-center md:text-left">
            {/* Logo & Description */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-3">
                <img
                  src="/favicon.ico"
                  alt="Bto3 E3lanat Logo"
                  width={55}
                  height={55}
                  loading="lazy"
                  className="h-12 w-auto"
                />
                <span className="font-extrabold text-2xl tracking-wide">
                  Bto3 E3lanat
                </span>
              </div>
              <p className="text-white/90 max-w-xs text-sm md:text-base leading-relaxed">
                {t('footer.description')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg md:text-xl mb-4">{t('footer.quickLinks')}</h3>
              <ul className="space-y-2">
                {[
                  { id: 'services', label: t('nav.services') },
                  { id: 'process', label: t('nav.process') },
                  { id: 'why-us', label: t('nav.whyUs') },
                  { id: 'contact', label: t('nav.contact') },
                ].map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(id);
                      }}
                      aria-label={label}
                      className="text-white/80 hover:text-white transition-colors text-sm md:text-base"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Language */}
            <div className="flex flex-col items-center md:items-end">
              <h3 className="font-semibold text-lg md:text-xl mb-4">{t('footer.connect')}</h3>
              
              {/* Social Icons */}
              <div className="flex gap-4 mb-5">
                {[
                  { icon: <FaFacebookF />, href: 'https://www.facebook.com/share/19T4FtqpDp/', label: t('social.facebook') ?? 'Facebook' },
                  { icon: <FaInstagram />, href: 'https://www.instagram.com/amazon6534?igsh=MTMxZHJsczJ3bTd1ag==', label: t('social.instagram') ?? 'Instagram' },
                ].map(({ icon, href, label }, idx) => (
                  <a
                    key={idx}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-10 h-10 bg-white/20 border border-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    <span className="text-white text-lg">
                      {React.cloneElement(icon as React.ReactElement, { 'aria-hidden': true })}
                    </span>
                  </a>
                ))}
              </div>

              {/* Language Switch */}
              <LanguageToggle />
            </div>
          </div>

          {/* Bottom Line */}
          <div className="border-t border-white/40 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-center gap-4">
              
              {/* Links */}
              <div className="flex flex-col md:flex-row gap-3 md:gap-6">
                <button
                  onClick={() => setModalContent('privacy')}
                  aria-label={t('footer.privacy')}
                  className="text-white/80 hover:text-white transition-colors text-xs md:text-sm"
                >
                  {t('footer.privacy')}
                </button>
                <button
                  onClick={() => setModalContent('terms')}
                  aria-label={t('footer.terms')}
                  className="text-white/80 hover:text-white transition-colors text-xs md:text-sm"
                >
                  {t('footer.terms')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {modalContent && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={() => setModalContent(null)}
        >
          <div 
            className={`bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8 relative ${isRTL ? 'rtl' : 'ltr'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setModalContent(null)}
              aria-label={t('common.close')}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {modalData[modalContent].title}
            </h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {modalData[modalContent].content}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
