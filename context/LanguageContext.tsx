"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "th" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (thText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
      const savedLang = localStorage.getItem("language") as Language;
      if (savedLang === "th" || savedLang === "en") {
        setLanguage(savedLang);
      }
    }, 0);
  }, []);

  const toggleLanguage = () => {
    const nextLang = language === "en" ? "th" : "en";
    setLanguage(nextLang);
    localStorage.setItem("language", nextLang);
  };

  const t = (thText: string, enText: string) => {
    if (!isMounted) return enText; // Default to English during hydration
    return language === "th" ? thText : enText;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
