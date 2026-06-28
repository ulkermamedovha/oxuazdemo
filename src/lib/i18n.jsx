import { createContext, useContext, useMemo, useState } from "react";

const STORAGE_KEY = "oxuaz-lang";

const dictionaries = {
  AZ: {
    search: "Xəbər axtar...",
    login: "LogIn",
    home: "Ana səhifə",
    about: "Haqqımızda",
    contact: "Əlaqə",
    categories: "Kateqoriyalar",
    quickLinks: "Sürətli keçidlər",
    adminLogin: "LogIn",
    live: "LİVE",
    searchResultsFor: "üçün axtarış nəticələri",
    prev: "Əvvəlki",
    next: "Növbəti",
    loading: "Yüklənir...",
    noNews: "Xəbər tapılmadı",
  },
  RU: {
    search: "Поиск новостей...",
    login: "Вход для логина",
    home: "Главная",
    about: "О нас",
    contact: "Контакты",
    categories: "Категории",
    quickLinks: "Быстрые ссылки",
    adminLogin: "Вход для пользователя",
    live: "ЭФИР",
    searchResultsFor: "результаты поиска",
    prev: "Предыдущая",
    next: "Следующая",
    loading: "Загрузка...",
    noNews: "Новости не найдены",
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "AZ";
    return localStorage.getItem(STORAGE_KEY) || "AZ";
  });

  const value = useMemo(
    () => ({
      lang,
      t: (key) => dictionaries[lang]?.[key] ?? dictionaries.AZ[key] ?? key,
      setLang: (next) => {
        setLang(next);
        localStorage.setItem(STORAGE_KEY, next);
      },
      toggleLang: () => {
        setLang((prev) => {
          const next = prev === "AZ" ? "RU" : "AZ";
          localStorage.setItem(STORAGE_KEY, next);
          return next;
        });
      },
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
