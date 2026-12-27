import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";

export type Lang = "pt" | "es" | "en";

export const dicts: Record<Lang, Record<string, string>> = { pt, es, en };

export const SITE_URL = "https://psbusiness.com.br";

/** Home path for each language: "/" (pt), "/es", "/en". */
export function homePath(lang: Lang): "/" | "/es" | "/en" {
  return lang === "pt" ? "/" : lang === "es" ? "/es" : "/en";
}

/** Language fixed by the URL (home pages), or undefined for pages without a language prefix. */
export function langFromPath(pathname: string): Lang | undefined {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return "pt";
  if (p === "/es") return "es";
  if (p === "/en") return "en";
  return undefined;
}

export const htmlLang: Record<Lang, string> = { pt: "pt-BR", es: "es-PY", en: "en" };

export function translate(lang: Lang, k: string) {
  return dicts[lang][k] ?? dicts.pt[k] ?? k;
}
