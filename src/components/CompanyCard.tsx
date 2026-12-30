import * as m from "framer-motion/m";
import type { Company } from "@/data/companies";
import { useT } from "@/i18n";

function getInitials(name: string): string {
  const cleaned = name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !/^(de|da|do|e|of|the|and)$/i.test(w));
  const letters = cleaned.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "");
  return letters.join("") || name.slice(0, 2).toUpperCase();
}

export function CompanyCard({ company, index }: { company: Company; index: number }) {
  const { lang, t } = useT();
  const sector =
    lang === "en" ? company.sectorEn : lang === "es" ? company.sectorEs : company.sector;
  const description =
    lang === "en"
      ? company.descriptionEn
      : lang === "es"
        ? company.descriptionEs
        : company.description;
  const Card = company.url ? m.a : m.div;
  const link = company.url
    ? { href: company.url, target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Card
      {...link}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
      className="group relative flex h-full w-full flex-col bg-card shadow-card border border-border hover:border-gold-soft/40 transition-all duration-500 overflow-hidden p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
    >
      {/* Top meta */}
      <div className="flex items-start justify-between mb-5 gap-2 sm:min-h-8">
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/75">
          {String(index + 1).padStart(2, "0")} / {sector}
        </span>
        {company.url && (
          <span
            aria-hidden
            className="text-gold-soft opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0 text-lg"
          >
            ↗
          </span>
        )}
      </div>

      {/* Logo — same square tile for every company */}
      <div className="mb-6 flex justify-center">
        {company.logo ? (
          <div className="aspect-square w-36 overflow-hidden ring-1 ring-white/15 shadow-soft">
            <img
              src={company.logo}
              alt={`Logo ${company.name}`}
              loading="lazy"
              decoding="async"
              width={480}
              height={480}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ) : (
          <div
            className="flex aspect-square w-36 items-center justify-center ring-1 ring-gold/30 text-foreground/80 font-display text-2xl tracking-wider"
            aria-label={`${t("companies.initials")} ${company.name}`}
          >
            {getInitials(company.name)}
          </div>
        )}
      </div>

      {/* Bottom info — grows and pushes CTA to the bottom */}
      <div className="flex flex-1 flex-col border-t border-border pt-5">
        <h3 className="font-display text-xl mb-2 text-balance">
          {company.name}
          {company.url && <span className="sr-only"> {t("common.newTab")}</span>}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty flex-1">
          {description}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold-soft group-hover:text-foreground transition-colors duration-300">
          <span>{t(company.url ? "companies.visit" : "companies.soon")}</span>
          {company.url && (
            <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-12" />
          )}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold-soft to-transparent scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-700" />
    </Card>
  );
}
