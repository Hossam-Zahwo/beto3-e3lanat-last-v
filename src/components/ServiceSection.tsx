import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { FaCalculator, FaMoneyBillWave, FaBuilding } from "react-icons/fa";
import { X } from "lucide-react";

const ServiceSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [selectedService, setSelectedService] = useState<null | number>(null);

  const services = [
    {
      icon: <FaCalculator />,
      color: "text-blue-600",
      title: t("serviceSection.audit.title"),
      description: t("serviceSection.audit.description"),
      details: t("serviceSection.audit.details"),
    },
    {
      icon: <FaMoneyBillWave />,
      color: "text-green-600",
      title: t("serviceSection.tax.title"),
      description: t("serviceSection.tax.description"),
      details: t("serviceSection.tax.details"),
    },
    {
      icon: <FaBuilding />,
      color: "text-purple-600",
      title: t("serviceSection.government.title"),
      description: t("serviceSection.government.description"),
      details: t("serviceSection.government.details"),
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <div
          className={`max-w-4xl mx-auto mb-12 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {t("serviceSection.title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" />
        </div>

        {/* المحتوى */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div
            className={`text-lg md:text-xl text-gray-700 leading-relaxed mb-12 ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            <p>
              {t('serviceSection.description.part1')}
              <span className="text-blue-500 font-bold text-xl">{t('serviceSection.description.nas')}</span>
              {t('serviceSection.description.part2')}
              <span className="text-brand-primary font-bold text-xl">{t('serviceSection.description.bto3')}</span>
            </p>
            <p className="mt-4 text-base text-gray-600">
              {t('serviceSection.description.details')}
            </p>
          </div>

          {/* البطاقات */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="cursor-pointer text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-purple-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
                onClick={() => setSelectedService(idx)}
              >
                <div
                  className={`text-5xl mb-4 ${service.color} flex justify-center items-center`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal للتفاصيل (بدون أنيميشن) */}
      {selectedService !== null && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative overflow-hidden">
            {/* زر الإغلاق */}
            <button
  className="absolute top-3 right-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center"
  onClick={() => setSelectedService(null)}
>
  <X size={20} />
</button>

            {/* محتوى الخدمة */}
            <div className="flex flex-col items-center text-center">
              <div
                className={`text-6xl mb-4 ${services[selectedService].color}`}
              >
                {services[selectedService].icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {services[selectedService].title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {services[selectedService].details}
              </p>
            </div>

            {/* خط ديكوري */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-b-2xl" />
          </div>
        </div>
      )}
    </section>
  );
};

export default ServiceSection;