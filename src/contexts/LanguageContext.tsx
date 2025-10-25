import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, LanguageContextType } from '../types';
import { getTranslation } from '../utils/translations';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('eq-sense-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('eq-sense-language', language);
  }, [language]);

  const t = (key: string, params?: Record<string, string>): string => {
    return getTranslation(language, key, params);
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}