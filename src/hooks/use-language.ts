'use client'
import { useTranslation } from 'react-i18next';
import { useCallback, useEffect, useState } from 'react';

export function useLanguage() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const changeLanguage = useCallback((lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('exam-calc-language', lng);
  }, [i18n]);

  const toggleLanguage = useCallback(() => {
    const newLang = i18n.language === 'hi' ? 'en' : 'hi';
    changeLanguage(newLang);
  }, [i18n.language, changeLanguage]);

  return {
    t,
    currentLanguage: i18n.language,
    changeLanguage,
    toggleLanguage,
    mounted,
  };
}
