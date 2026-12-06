"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface ThemeContextValue {
  dark: boolean;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  dark: false,
  toggleDark: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const darkRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem("newscard-theme");
    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    darkRef.current = isDark;
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.classList.toggle("dark", isDark);
    const id = requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
      setDark(isDark);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const toggleDark = useCallback(() => {
    const next = !darkRef.current;
    darkRef.current = next;
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("newscard-theme", next ? "dark" : "light");
    } catch {
      // ignore storage quota errors
    }
    setDark(next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
