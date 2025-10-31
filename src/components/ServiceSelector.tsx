import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { AccountingEmailForm, AmazonEmailForm } from "./EmailForms";
import { FaCalculator, FaAmazon } from "react-icons/fa";

const ServiceSelector = () => {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: "accounting",
      title: t("serviceSelector.accounting.title"),
      description: t("serviceSelector.accounting.description"),
      icon: <FaCalculator className="text-4xl" />,
      color: "from-yellow-400 to-yellow-500",
    },
    {
      id: "amazon",
      title: t("serviceSelector.amazon.title"),
      description: t("serviceSelector.amazon.description"),
      icon: <FaAmazon className="text-4xl" />,
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    const element = document.getElementById(`${serviceId}-form`);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleBackToServices = () => {
    setSelectedService(null);
    const element = document.getElementById("services-section");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  // لو تم اختيار خدمة، نعرض الفورم المناسب
  if (selectedService) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* زر العودة */}
            <div className="text-center mb-10">
              <Button
                variant="outline"
                onClick={handleBackToServices}
                className="px-6 py-2 hover:bg-gray-100 transition-colors"
              >
                ← {t("serviceSelector.backToServices")}
              </Button>
            </div>

            {selectedService === "accounting" && (
              <div id="accounting-form">
                <AccountingEmailForm />
              </div>
            )}

            {selectedService === "amazon" && (
              <div id="amazon-form">
                <AmazonEmailForm />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // عرض قائمة الخدمات
  return (
    <section id="services-section" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl p-6 font-bold mb-6 text-center bg-gradient-to-r from-brand-primary via-amber-400 to-amber-500 bg-clip-text text-transparent tracking-tight">
            {t("serviceSelector.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            {t("serviceSelector.subtitle")}
          </p>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            {t("serviceSelector.info")}
          </p>
        </header>

        {/* البطاقات */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <Card
              key={service.id}
              className="group bg-white border border-yellow-100 hover:border-yellow-300 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <CardHeader className="text-center">
                <div
                  className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-bold mb-2 text-gray-800">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  size="lg"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => handleServiceSelect(service.id)}
                >
                  {t("form.submit")}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSelector;
