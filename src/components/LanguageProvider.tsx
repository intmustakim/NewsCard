"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type AppLang = "bn" | "en";

interface LanguageContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "bn",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLang>("bn");

  useEffect(() => {
    const saved = localStorage.getItem("newscard-lang");
    if (saved === "en" || saved === "bn") {
      document.documentElement.lang = saved;
      const id = requestAnimationFrame(() => setLangState(saved));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("newscard-lang", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "bn" ? "en" : "bn");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
