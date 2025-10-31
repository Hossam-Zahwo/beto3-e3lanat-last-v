
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { FaCalculator, FaSearch, FaMoneyBillWave, FaBuilding, FaAmazon } from 'react-icons/fa';

const Carousel = () => {
  const { t, dir } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: <FaCalculator className="text-6xl" />,
      title: <>{t('carousel.accounting.title.part1')}<span className="text-white font-bold text-3xl">{t('carousel.accounting.title.nas')}</span>{t('carousel.accounting.title.part2')}<span className="text-white font-bold text-3xl">{t('carousel.accounting.title.bto3')}</span></>,
      description: t('carousel.accounting.description'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FaSearch className="text-6xl" />,
      title: t('carousel.audit.title'),
      description: t('carousel.audit.description'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <FaMoneyBillWave className="text-6xl" />,
      title: t('carousel.tax.title'),
      description: t('carousel.tax.description'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <FaBuilding className="text-6xl" />,
      title: t('carousel.government.title'),
      description: t('carousel.government.description'),
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: <FaAmazon className="text-6xl" />,
      title: t('carousel.amazon.title'),
      description: t('carousel.amazon.description'),
      color: 'from-orange-500 to-orange-600'
    }
  ];

  // Pause control (hover/focus)
  const pausedRef = useRef(false)
  const setPaused = useCallback((v: boolean) => {
    pausedRef.current = v
  }, [])

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null
    if (!pausedRef.current) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [slides.length])

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((s) => (s - 1 + slides.length) % slides.length)
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((s) => (s + 1) % slides.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slides.length])

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-2xl" dir={dir}>
      <div className="relative h-80 sm:h-96">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className={`h-full w-full bg-gradient-to-br ${slide.color} flex items-center justify-center text-white`}
            >
              <div className="text-center px-6 flex flex-col justify-center max-w-2xl">
                <div className="mb-6 flex justify-center animate-bounce">
                  {React.cloneElement(slide.icon as React.ReactElement, { 'aria-hidden': true })}
                </div>
                <h3 className="text-2xl font-bold mb-3">
                  {slide.title}
                </h3>
                <p className="text-base opacity-90">
                  {slide.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Dots for mobile navigation only */}
      <div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Screen reader live region to announce current slide */}
        <div className="sr-only" aria-live="polite">
          {slides[currentSlide]?.title}
        </div>
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={t ? t('carousel.goto') ?? `Go to slide ${index + 1}` : `Go to slide ${index + 1}`}
            onClick={() => setCurrentSlide(index)}
            aria-current={index === currentSlide ? 'true' : undefined}
            className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
