import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { FaSearch, FaLightbulb, FaCalculator, FaChartLine } from 'react-icons/fa';

const Process = () => {
  const { t } = useLanguage();

  const steps = [
    {
      icon: <FaSearch className="text-4xl" />,
      title: t('step1.title'),
      description: t('step1.desc')
    },
    {
      icon: <FaLightbulb className="text-4xl" />,
      title: t('step2.title'),
      description: t('step2.desc')
    },
    {
      icon: <FaCalculator className="text-4xl" />,
      title: t('step3.title'),
      description: t('step3.desc')
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: t('step4.title'),
      description: t('step4.desc')
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-50 to-white">
      <div className="container mx-auto px-4">
        {/* عنوان القسم */}
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl p-6 font-bold mb-6 text-center bg-gradient-to-r from-brand-primary via-amber-400 to-amber-500 bg-clip-text text-transparent tracking-tight">
            {t('process.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('process.subtitle')}
          </p>
        </header>

        {/* الخطوات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center group transform transition duration-500 hover:-translate-y-2"
            >
              <div className="relative mb-6 flex justify-center">
                {/* أيقونة داخل دائرة */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>

                
              </div>

              {/* النصوص */}
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
