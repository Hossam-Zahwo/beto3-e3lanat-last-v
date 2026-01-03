import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const TrustLogos = () => {
  const { t } = useLanguage();

  const marketplaces = [
    {
      name: 'Amazon',
      logo: '/amazon.png',
      alt: 'Amazon Logo',
      url: 'https://www.amazon.com/'
    },
    {
      name: 'Noon',
      logo: '/noon.png',
      alt: 'Noon Logo',
      url: 'https://www.noon.com/egypt-ar/'
    },
    {
      name: 'Jumia',
      logo: '/jumia.png',
      alt: 'Jumia Logo',
      url: 'https://www.jumia.com.eg/'
    }
  ];

  return (
    <div className="mb-8">
      <p className="text-sm text-gray-500 mb-4 font-medium text-center">
        {t('hero.trustedPartners') || 'Trusted partners with leading marketplaces'}
      </p>
      <div className="flex items-center justify-center gap-8 md:gap-12">
        {marketplaces.map((marketplace) => (
          <a
            key={marketplace.name}
            href={marketplace.url}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-all duration-300 flex items-center justify-center"
            aria-label={`Visit ${marketplace.name}`}
          >
            <img
              src={marketplace.logo}
              alt={marketplace.alt}
              className="h-10 md:h-12 w-auto max-w-[140px] object-contain transition-transform duration-300 hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const textFallback = document.createElement('div');
                textFallback.textContent = marketplace.name;
                textFallback.className = 'text-gray-600 font-semibold text-lg';
                target.parentNode?.appendChild(textFallback);
              }}
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default TrustLogos;
