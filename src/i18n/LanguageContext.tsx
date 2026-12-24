import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TRANSLATIONS, TranslationKey } from './translations';

export type SupportedLanguage = 'en' | 'hi' | 'te' | 'mr' | 'bn';

const LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  te: 'te-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
};

export interface LanguageContextType {
  language: SupportedLanguage;
  locale: string;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: TranslationKey, fallback?: string) => string;
  isHindi: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'geoversed_preferred_language';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as SupportedLanguage | null;
      if (saved && ['en', 'hi', 'te', 'mr', 'bn'].includes(saved)) {
        return saved;
      }
      // Check browser language
      if (typeof navigator !== 'undefined') {
        const navLang = navigator.language?.toLowerCase() || '';
        if (navLang.startsWith('hi')) return 'hi';
        if (navLang.startsWith('te')) return 'te';
        if (navLang.startsWith('mr')) return 'mr';
        if (navLang.startsWith('bn')) return 'bn';
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      const metaTitle = TRANSLATIONS[language]?.['meta.title'] || TRANSLATIONS.en['meta.title'];
      if (metaTitle) {
        document.title = metaTitle;
      }
    }
  }, [language]);

  const t = (key: TranslationKey, fallback?: string): string => {
    const dict = TRANSLATIONS[language];
    if (dict && dict[key]) {
      return dict[key];
    }
    // Fallback to English translation
    const enDict = TRANSLATIONS.en;
    if (enDict && enDict[key]) {
      return enDict[key];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        locale: LOCALE_MAP[language],
        setLanguage,
        t,
        isHindi: language === 'hi',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
