import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/ps-logo-official.webp";
import { homePath, useT } from "@/i18n";
import { openCookiePreferences } from "@/lib/cookie-consent";

export function SiteFooter() {
  const { t, lang } = useT();
  const home = homePath(lang);
  const homeHref = (id: string) => (home === "/" ? `/#${id}` : `${home}#${id}`);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-noir text-foreground relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <img
                src={logo}
                alt="PS Business Group"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <div>
                <div className="font-display text-lg tracking-[0.15em] text-gold-soft">
                  PS BUSINESS
                </div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/80">
                  {t("footer.subtitle")}
                </div>
              </div>
            </div>
            <p className="text-sm text-foreground/80 max-w-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
            <p className="mt-4 text-sm text-foreground/80">
              <a
                href="mailto:contato@psbusiness.com.br"
                className="[overflow-wrap:anywhere] hover:text-foreground underline-offset-4 hover:underline"
              >
                contato@psbusiness.com.br
              </a>
              <br />
              {t("footer.location")}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-5">
              {t("footer.nav")}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to={home}
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <a
                  href={homeHref("empresas")}
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("nav.companies")}
                </a>
              </li>
              <li>
                <a
                  href={homeHref("sobre")}
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("nav.about")}
                </a>
              </li>
              <li>
                <a
                  href={homeHref("contato")}
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("nav.contact")}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-5">
              {t("footer.legal")}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/privacidade"
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link
                  to="/termos"
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("footer.terms")}
                </Link>
              </li>
              <li>
                <Link
                  to="/aviso-legal"
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300"
                >
                  {t("footer.legalNotice")}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="inline-flex min-h-6 items-center text-foreground/80 hover:text-foreground transition-colors duration-300 text-left"
                >
                  {t("footer.cookies")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/80">
          <div>
            © {year} PS Business Group. {t("footer.rights")}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/ps_businessgroup/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex size-6 items-center justify-center text-foreground/80 hover:text-gold-soft hover:scale-110 transition-all duration-300"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://www.linkedin.com/company/ps-business-group"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex size-6 items-center justify-center text-foreground/80 hover:text-gold-soft hover:scale-110 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
