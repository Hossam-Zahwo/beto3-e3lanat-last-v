
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const WhyUs = () => {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="py-20 bg-gradient-to-r from-brand-primary to-amber-600 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            {t('whyus.title')}
          </h2>
          
          <blockquote className="text-2xl md:text-3xl leading-relaxed mb-8 font-light italic">
            "{t('whyus.quote')}"
          </blockquote>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 inline-block">
          <div className="text-4xl md:text-5xl font-bold mb-2 leading-tight md:leading-relaxed">
  {t('whyus.highlight')}
</div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
