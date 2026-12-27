import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  Link,
  useRouterState,
} from "@tanstack/react-router";
import { LanguageProvider, homePath, htmlLang, langFromPath, useT } from "@/i18n";
import { CookieBanner } from "@/components/CookieBanner";
import { Analytics } from "@/components/Analytics";
import { companies } from "@/data/companies";

import appCss from "../styles.css?url";
import displayFont from "@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url";
import textFont from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";

function NotFoundComponent() {
  const { t, lang } = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-display text-7xl text-gold">404</div>
        <h2 className="mt-4 font-display text-2xl">{t("notFound.title")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("notFound.description")}</p>
        <div className="mt-8">
          <Link
            to={homePath(lang)}
            className="inline-flex items-center gap-2 border border-foreground px-6 py-3 text-sm hover:bg-foreground hover:text-background transition-all"
          >
            {t("legal.back")} <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PS Business Group — Grupo de empresas" },
      {
        name: "description",
        content:
          "Grupo empresarial binacional (Brasil e Paraguai) reunindo empresas de excelência em logística, agronegócio, educação, esporte, capital, real estate, viagens, jurídico e mais.",
      },
      { name: "author", content: "PS Business Group" },
      { property: "og:title", content: "PS Business Group — Grupo de empresas" },
      {
        property: "og:description",
        content:
          "Grupo empresarial binacional, Brasil e Paraguai, com 10 empresas em setores estratégicos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "PS Business Group — Grupo de empresas" },
      {
        name: "twitter:description",
        content:
          "Grupo empresarial binacional, Brasil e Paraguai, com 10 empresas em setores estratégicos.",
      },
      { property: "og:image", content: "https://psbusiness.com.br/og-image.jpg" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#000000" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "PS Business Group",
          url: "https://psbusiness.com.br",
          logo: "https://psbusiness.com.br/og-image.jpg",
          description:
            "Grupo empresarial binacional (Brasil e Paraguai) reunindo empresas de excelência em logística, agronegócio, educação, esporte, capital, real estate, viagens, jurídico e mais.",
          email: "contato@psbusiness.com.br",
          areaServed: [
            { "@type": "Country", name: "Brasil" },
            { "@type": "Country", name: "Paraguai" },
          ],
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "contato@psbusiness.com.br",
              availableLanguage: ["pt-BR", "es", "en"],
              areaServed: ["BR", "PY"],
            },
          ],
          subOrganization: companies.map((c) => ({
            "@type": "Organization",
            name: c.name,
            url: c.url,
          })),
          sameAs: [
            "https://www.instagram.com/ps_businessgroup/",
            "https://www.linkedin.com/company/ps-business-group",
          ],
        }),
      },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: displayFont,
        crossOrigin: "anonymous",
      },
      { rel: "preload", as: "font", type: "font/woff2", href: textFont, crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function usePathname() {
  return useRouterState({ select: (s) => s.location.pathname });
}

function RootShell({ children }: { children: React.ReactNode }) {
  const routeLang = langFromPath(usePathname());
  return (
    <html lang={htmlLang[routeLang ?? "pt"]}>
      <head>
        <HeadContent />
        {/* Sections fade in with JavaScript; without it, show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const routeLang = langFromPath(usePathname());
  return (
    <LanguageProvider routeLang={routeLang}>
      <Outlet />
      <CookieBanner />
      <Analytics />
    </LanguageProvider>
  );
}
