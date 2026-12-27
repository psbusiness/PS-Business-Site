import { useEffect, useState, type ReactNode } from "react";
import { htmlLang, translate, type Lang } from "./config";
import { LangCtx } from "./context";

export function LanguageProvider({
  children,
  routeLang,
}: {
  children: ReactNode;
  routeLang?: Lang;
}) {
  const [storedLang, setLangState] = useState<Lang>(routeLang ?? "pt");
  const lang = routeLang ?? storedLang;

  // Pages without a language prefix (legal pages) use the last chosen language.
  useEffect(() => {
    if (routeLang) {
      setLangState(routeLang);
      try {
        localStorage.setItem("ps-lang", routeLang);
      } catch {
        // ignore
      }
      return;
    }
    try {
      const saved = localStorage.getItem("ps-lang") as Lang | null;
      if (saved === "pt" || saved === "es" || saved === "en") setLangState(saved);
    } catch {
      // ignore
    }
  }, [routeLang]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = htmlLang[lang];
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("ps-lang", l);
    } catch {
      // ignore
    }
  };

  const t = (k: string) => translate(lang, k);

  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}
