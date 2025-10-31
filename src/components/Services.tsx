import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { FaRocket, FaChartLine, FaBox, FaCalculator, FaBullseye, FaGlobe } from 'react-icons/fa';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: <FaBullseye className="text-4xl" />,
      title: t('service1.title'),
      description: t('service1.desc')
    },
    {
      icon: <FaRocket className="text-4xl" />,
      title: t('service2.title'),
      description: t('service2.desc')
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: t('service3.title'),
      description: t('service3.desc')
    },
    {
      icon: <FaBox className="text-4xl" />,
      title: t('service4.title'),
      description: t('service4.desc')
    }
  ];

  const mainService = {
    icon: <FaGlobe className="text-5xl" />,
    title: t('service5.title'),
    description: t('service5.desc')
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold p-5 mb-6 text-center bg-gradient-to-r from-brand-primary via-amber-400 to-amber-500 bg-clip-text text-transparent tracking-tight">
  {t('services.title')}
</h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </header>

        {/* New Main Service Section */}
        <div className="text-center mb-16 group">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full flex justify-center items-center bg-gradient-to-r from-brand-primary to-amber-500 text-white transform group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                {mainService.icon}
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900">
                {mainService.title}
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {mainService.description}
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex justify-center items-center bg-gradient-to-r from-yellow-400 to-yellow-500 f text-white transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* قسم المحاسبة والمراجعة */}
        <div className="mt-20 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
            <FaCalculator className="text-4xl" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            {t('serviceSection.title')}
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('serviceSection.description.part1')}
            <span className="text-blue-500 font-bold text-xl">{t('serviceSection.description.nas')}</span>
            {t('serviceSection.description.part2')}
            <span className="text-brand-primary font-bold text-xl">{t('serviceSection.description.bto3')}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
