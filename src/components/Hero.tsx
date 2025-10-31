import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const { t, dir, isRTL } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-primary via-amber-400 to-amber-500 overflow-hidden"
      aria-label={t('hero.ariaLabel')}
      dir={dir}
    >
      <div className="container mx-auto px-4 py-24 relative z-10 text-center">
        {/* Title */}
        <h1
          className={`text-4xl sm:text-6xl md:text-8xl py-5 font-extrabold mb-8 drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-700 to-white ${
            isRTL ? 'leading-[1.45] md:leading-[1.3]' : 'leading-tight'
          }`}
        >
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl md:text-3xl text-gray-800 mb-10 leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-14">
          <div className="relative">
            {/* Featured badge */}
        
            <Button
              type="button"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="relative z-20 bg-black hover:bg-gray-900 text-white px-8 md:px-10 py-4 md:py-5 text-lg md:text-2xl font-bold shadow-[0_18px_40px_rgba(0,0,0,0.28)] border-4 border-amber-400 ring-4 ring-amber-300/30 transition-transform hover:scale-105"
              aria-label={t('hero.ctaAria')}
              aria-describedby="hero-cta-badge"
              title={t('hero.cta')}
            >
              {t('hero.cta')}
            </Button>
            {/* halo */}
            <span className="pointer-events-none absolute inset-0 -z-10 rounded-xl blur-2xl bg-gradient-to-r from-amber-300 to-yellow-400 opacity-40" />
          </div>

          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('services')}
            className="border-4 border-black text-black hover:bg-black hover:text-white px-8 md:px-10 py-4 md:py-5 text-lg md:text-2xl font-bold shadow-md transition-transform hover:scale-105"
            aria-label={t('hero.secondaryAria')}
            title={t('hero.secondary')}
          >
            {t('hero.secondary')}
          </Button>
        </div>

    {/* Logos Section (smaller) */}
<div className="flex justify-center  items-center gap-20 mb-6 flex-wrap">
  <a href="https://www.amazon.eg/" target="_blank" rel="noopener noreferrer">
    <img
      loading="lazy"
      src="/images/Amazon_logo.svg.webp"
      alt="Amazon Egypt logo"
      className="h-8 md:h-8 w-auto object-contain transition-transform duration-200 hover:scale-105 cursor-pointer"
    />
  </a>
  <a href="https://www.noon.com/egypt-ar/" target="_blank" rel="noopener noreferrer">
  <img
  loading="lazy"
  src="/images/noon-com-logo-png_seeklogo-467331 (1).png"
  alt="Noon Egypt logo"
  className="h-20 md:h-28 w-auto object-contain transition-transform duration-200 hover:scale-105 cursor-pointer"
/>

  </a>
  <a href="https://www.jumia.com.eg/" target="_blank" rel="noopener noreferrer">
    <img
      loading="lazy"
      src="/images/1200px-JumiaLogo_(14) (1).png"
      alt="Jumia Egypt logo"
      className="h-6 md:h-8 w-40 object-contain transition-transform duration-200 hover:scale-105 cursor-pointer"
    />
  </a>
</div>


        {/* Scroll Down */}
        <div className="mt-16">
          <button
            type="button"
            onClick={() => scrollToSection('services')}
            aria-label={t('hero.scrollDownAria')}
            title={t('hero.scrollDownAria')}
            className="inline-flex flex-col items-center hover:scale-110 transition-transform"
          >
            <ArrowDown aria-hidden="true" className="w-10 h-10 animate-bounce mb-2" />
            <span className="sr-only">
              {t('hero.scrollToServices') ?? t('hero.scrollDownAria') ?? 'Scroll to services'}
            </span>
            <span className="text-lg font-semibold text-black">{t('hero.secondary')}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
