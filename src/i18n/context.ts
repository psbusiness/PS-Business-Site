import { createContext, useContext } from "react";
import type { Lang } from "./config";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };

export const LangCtx = createContext<Ctx>({ lang: "pt", setLang: () => {}, t: (k) => k });

export function useT() {
  return useContext(LangCtx);
}
