import { SITE_URL, homePath, htmlLang, translate, type Lang } from "@/i18n";
import skylineBg from "@/assets/ps-skyline.webp";

const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/Vp46e3IjKETKAi2tCDp1ZEMcc382/social-images/social-1776567463821-Oficial_-_PS_Business_Group_-_Horizontal.webp";

const ogLocale: Record<Lang, string> = { pt: "pt_BR", es: "es_PY", en: "en_US" };

/** <head> for the home page in one language, with hreflang links to the others. */
export function homeHead(lang: Lang) {
  const t = (k: string) => translate(lang, k);
  const url = `${SITE_URL}${homePath(lang) === "/" ? "/" : homePath(lang)}`;
  const others = (["pt", "es", "en"] as const).filter((l) => l !== lang);
  return {
    meta: [
      { title: t("meta.title") },
      { name: "description", content: t("meta.description") },
      { property: "og:title", content: t("meta.title") },
      { property: "og:description", content: t("meta.description") },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: ogLocale[lang] },
      ...others.map((l) => ({ property: "og:locale:alternate", content: ogLocale[l] })),
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t("meta.title") },
      { name: "twitter:description", content: t("meta.description") },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: htmlLang.pt, href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: htmlLang.es, href: `${SITE_URL}/es` },
      { rel: "alternate", hrefLang: htmlLang.en, href: `${SITE_URL}/en` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
      {
        rel: "preload",
        as: "image",
        href: skylineBg,
        type: "image/webp",
        fetchPriority: "high" as const,
      },
    ],
  };
}
