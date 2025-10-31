import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { HiMenu, HiX } from 'react-icons/hi';

import LanguageToggle from './LanguageToggle';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { t, dir, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clickedItem, setClickedItem] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Observe sections for active nav highlight
  useEffect(() => {
    const ids = ['services', 'process', 'why-us', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    setClickedItem(sectionId);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
      setTimeout(() => setClickedItem(null), 500);
    }, 150);
  };

  const navItems = [
    { id: 'services', label: t('nav.services') },
    { id: 'process', label: t('nav.process') },
    { id: 'why-us', label: t('nav.whyUs') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header
      className={`fixed p-2 top-0 w-full z-50 transition-all duration-500 rounded-2xl
      ${
        isScrolled
          ? 'glass-effect shadow-lg animate-header-show scale-95'
          : 'bg-transparent scale-100'
      }`}
      dir={dir}
    >
      <nav
  ref={el => { navRef.current = el }}
        role="navigation"
        aria-label={t('header.navAria') ?? 'Main navigation'}
        className="container mx-auto px-4 py-4 relative flex items-center justify-between"
      >
        {/* Left - Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              aria-current={activeId === item.id ? 'page' : undefined}
              className={`text-gray-700 hover:text-black font-medium transition-all hover:scale-105 ${
                activeId === item.id ? 'text-brand-primary font-semibold' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Logo + Name */}
        {/* موبايل: يبقوا في أول الناف - ديسكتوب: يبقوا في النص */}
        <div className="flex items-center gap-3 lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
          <img
            src="/favicon.ico"
            alt={t('header.logoAlt') ?? 'Company logo'}
            width={160}
            height={160}
            className={`h-20 w-auto transition-transform ${
              isScrolled ? 'scale-90' : 'scale-100'
            }`}
          />
          <span className="bg-gradient-to-r from-black via-gray-700 to-gray-500 bg-clip-text text-transparent text-xl font-bold whitespace-nowrap">
            Bto3 E3lanat
          </span>
        </div>

        {/* Right - Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          <LanguageToggle />
          <Button
            onClick={() => scrollToSection('contact')}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold shadow-glow hover:scale-105 transition-transform"
          >
            {t('hero.cta')}
          </Button>
          {user ? (
            <>
              <Button
                onClick={() => navigate('/tickets')}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow"
              >
                {t('header.viewTickets')}
              </Button>
              <div className="relative group">
                <Button onClick={logout} className="bg-gray-200 text-black">{t('header.logout')}</Button>
                <div
                  className="pointer-events-none absolute left-1/2 top-full z-50 hidden -translate-x-1/2 pt-2 group-hover:block"
                  aria-hidden="true"
                >
                  <div className="w-max rounded-2xl border border-amber-200 bg-white/95 px-4 py-2 text-xs text-slate-600 shadow-xl backdrop-blur">
                    <div className="font-semibold text-slate-800">{user.email}</div>
                    <div className="mt-1 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                      {user.role}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <Button onClick={() => navigate('/login')} className="bg-blue-600 text-white ml-2">Login</Button>
          )}
        </div>

        {/* Right - Mobile Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-black focus:outline-none"
            aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile/Tablet Dropdown */}
      {menuOpen && (
        <div
          className={`lg:hidden bg-white shadow-lg border-t rounded-b-2xl animate-slide-down ${
            isRTL ? 'rtl-text' : 'ltr-text'
          }`}
        >
          <div className="flex flex-col p-4 space-y-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-current={activeId === item.id ? 'page' : undefined}
                className={`text-gray-700 hover:text-brand-primary font-medium text-lg transition-colors ${
                  activeId === item.id ? 'text-brand-primary font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="flex justify-center">
              <LanguageToggle />
            </div>

            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold w-full"
            >
              {t('hero.cta')}
            </Button>
            {user ? (
              <div className="flex flex-col gap-3">
                <Button
                  onClick={() => { setMenuOpen(false); navigate('/tickets') }}
                  className="bg-blue-600 text-white"
                >
                  {t('header.viewTickets')}
                </Button>
                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                  <div className="font-semibold">{user.email}</div>
                  <div className="text-xs uppercase tracking-wide text-amber-600">Role: {user.role}</div>
                </div>
                <Button onClick={logout} className="bg-gray-200 text-black">{t('header.logout')}</Button>
              </div>
            ) : (
              <Button onClick={() => { setMenuOpen(false); navigate('/login') }} className="bg-blue-600 text-white mt-2">Login</Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

