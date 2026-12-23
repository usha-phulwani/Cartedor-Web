import { createContext } from 'react';
import { type Language, type TranslationStructure } from '@/data/translations';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationStructure;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
