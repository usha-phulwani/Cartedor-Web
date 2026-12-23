import { useEffect, useState, useRef } from 'react';
import { Menu as MenuIcon, X, IceCream2, Globe, ChevronDown, Phone } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { type Language, LANGUAGES } from '@/data/translations';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const links = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.featured, href: '#featured' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.location, href: '#location' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close language menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLangInfo = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-[0_8px_30px_rgba(42,26,10,0.08)] py-2.5' : 'py-4 bg-cream-50/80 backdrop-blur-md'}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button onClick={() => go('#home')} className="flex items-center gap-2.5 group" aria-label="Carte D'Or home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow-md shadow-gold-400/30 transition-transform group-hover:scale-105">
            <IceCream2 className="h-5 w-5 text-choc-900" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none text-left">
            <span className="font-serif text-lg font-bold text-choc-900">Carte D'Or</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gold-600 font-semibold">Café Scoops</span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="relative px-3.5 py-2 text-sm font-medium text-choc-700/90 hover:text-gold-600 transition-colors group"
              >
                {l.label}
                <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 bg-gold-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
              </button>
            </li>
          ))}
        </ul>

        {/* Action Controls & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangMenuOpen(o => !o)}
              aria-expanded={langMenuOpen}
              aria-label="Select language"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-white/90 px-3 py-1.5 text-xs sm:text-sm font-semibold text-choc-900 hover:border-gold-400 hover:bg-gold-400/10 shadow-sm transition-all"
            >
              <span className="text-base leading-none">{activeLangInfo.flag}</span>
              <span className="hidden sm:inline text-xs font-bold tracking-wider">{activeLangInfo.code.toUpperCase()}</span>
              <Globe className="h-3.5 w-3.5 text-gold-600 hidden xs:inline" />
              <ChevronDown className={`h-3.5 w-3.5 text-choc-700/60 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Language Menu */}
            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-gold-400/30 bg-white p-1.5 shadow-xl shadow-choc-900/10 z-50 animate-fade-up">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gold-600 border-b border-gold-400/15 mb-1">
                  Select Language
                </div>
                {LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as Language);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      language === lang.code
                        ? 'bg-gold-400/20 text-choc-900 font-bold'
                        : 'text-choc-700 hover:bg-gold-400/10 hover:text-choc-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-base">{lang.flag}</span>
                      <span>{lang.name}</span>
                    </span>
                    {language === lang.code && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Phone Call Button */}
          <a
            href="tel:+34928322270"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 hover:bg-gold-400 px-3.5 py-1.5 text-xs font-bold text-choc-900 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-gold-600" />
            <span>{t.nav.callUs}</span>
          </a>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            className="lg:hidden h-9 w-9 grid place-items-center rounded-full border border-gold-400/30 bg-white text-choc-900 shadow-sm"
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="glass mx-4 mt-2 rounded-2xl border border-gold-400/20 p-2 flex flex-col gap-1 shadow-lg">
          {links.map(l => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-choc-900 hover:bg-gold-400/10 hover:text-gold-600 transition-colors"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li className="pt-2 border-t border-gold-400/20 px-2 pb-1 flex justify-between items-center text-xs text-choc-700/70">
            <span>Gelateria Carte D'Or</span>
            <a href="tel:+34928322270" className="font-bold text-gold-600 flex items-center gap-1">
              <Phone className="h-3 w-3" /> 0034 928 322 270
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
