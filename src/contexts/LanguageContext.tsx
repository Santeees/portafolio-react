import React, { createContext, useContext, useEffect, useState } from 'react';
import type { LanguageContextType } from '../types';
import { translations } from '../config/translations';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<'es' | 'en'>('es');

  useEffect(() => {
    // Cargar idioma desde localStorage
    const savedLanguage = localStorage.getItem('language') as 'es' | 'en' | null;
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    } else {
      // Detectar idioma del navegador
      const browserLanguage = navigator.language.toLowerCase();
      if (browserLanguage.startsWith('en')) {
        setLanguageState('en');
      } else {
        setLanguageState('es');
      }
    }
  }, []);

  useEffect(() => {
    // Guardar en localStorage
    localStorage.setItem('language', language);
    
    // Actualizar atributo lang del documento
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: 'es' | 'en') => {
    setLanguageState(lang);
  };

  // Función de traducción
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};