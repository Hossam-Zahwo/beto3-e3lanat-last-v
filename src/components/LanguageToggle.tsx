
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Globe } from 'lucide-react';

const LanguageToggle = () => {
  const { language, toggleLanguage, t } = useLanguage();

  const targetLabel = language === 'en' ? t('lang.ar') ?? 'Arabic' : t('lang.en') ?? 'English';
  const ariaLabel = `${t('lang.switchTo') ?? 'Switch to'} ${targetLabel}`;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="font-medium transition-all duration-300 hover:bg-brand-primary/10 hover:text-black hover:scale-105 group relative"
      aria-label={ariaLabel}
      aria-pressed={language === 'ar'}
      title={ariaLabel}
    >
      <Globe className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-300" aria-hidden="true" />
      <span className="hidden sm:inline">
        {language === 'en' ? t('lang.ar') : t('lang.en')}
      </span>
      <span className="sm:hidden">
        {language === 'en' ? 'ع' : 'En'}
      </span>

      {/* Screen-reader only: current language */}
      <span className="sr-only">
        {t('lang.current') ? `${t('lang.current')}: ${language === 'en' ? t('lang.en') : t('lang.ar')}` : `${language === 'en' ? 'English' : 'العربية'}`}
      </span>

      {/* Language indicator dot (visual only) */}
      <div
        aria-hidden="true"
        className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-colors duration-300 ${
          language === 'ar' ? 'bg-blue-500' : 'bg-green-500'
        }`}
      />
    </Button>
  );
};

export default LanguageToggle;
