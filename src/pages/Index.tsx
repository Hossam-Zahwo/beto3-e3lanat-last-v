import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Carousel from '../components/Carousel';
import ServiceSection from '../components/ServiceSection';
import ServiceSelector from '../components/ServiceSelector';
import Process from '../components/Process';
import WhyUs from '../components/WhyUs';
import Header from '../components/Header';

import Footer from '../components/Footer';

const Index = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observeElements = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1 }
      );

      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    };

    const cleanup = observeElements();
    return cleanup;
  }, []);

  return (
  <div className="min-h-screen relative">
    <main>
      <Header />
      

        {/* Hero Section - بدون خلفية إضافية لأنه فيه أنيميشن وخلفيته فعلياً موجودة */}
  <Hero />

        {/* Services Section - خلفية رمادي فاتح */}
        <div id="services" className="bg-gray-50">
          <Services />
        </div>

        {/* Carousel Section - عرض الخدمات بشكل تفاعلي */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-4">
            <Carousel />
          </div>
        </div>


        {/* Process Section - أبيض */}
        <div id="process" className="bg-white">
          <Process />
        </div>

        {/* Why Us Section - رمادي أغمق بسيط */}
        <div id="why-us" className="bg-gray-100">
          <WhyUs />
        </div>


        {/* Service Section - قسم المحاسبة والمراجعة */}
        <div className="bg-white">
          <ServiceSection />
        </div>

        {/* Service Selector - اختيار الخدمات */}
        <div id="contact"  className="bg-gray-50">
          <ServiceSelector />
        </div>

    </main>
    <Footer />
  </div>
  );
};

export default Index;