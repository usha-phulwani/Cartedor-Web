import React, { useState, useEffect } from 'react';
import { type Language, translations } from '@/data/translations';
import { LanguageContext } from '@/context/LanguageContextDef';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cartedor_lang') as Language;
      if (saved && ['en', 'es', 'de', 'fr'].includes(saved)) {
        return saved;
      }
      const browserLang = navigator.language.slice(0, 2);
      if (['es', 'de', 'fr'].includes(browserLang)) {
        return browserLang as Language;
      }
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('cartedor_lang', lang);
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language] || translations.en,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
