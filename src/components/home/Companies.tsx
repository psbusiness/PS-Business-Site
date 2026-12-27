import { CompanyCard } from "@/components/CompanyCard";
import { companies } from "@/data/companies";
import { useT } from "@/i18n";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function Companies() {
  const { t } = useT();
  return (
    <section id="empresas" className="py-28 lg:py-36 -scroll-mt-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal margin="-80px" className="max-w-4xl">
          <SectionTag className="mb-6">{t("tag.companies")}</SectionTag>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-balance">
            {t("home.eco.titleA")}{" "}
            <span className="italic text-gold-soft">{t("home.eco.titleB")}</span>.
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            {t("home.eco.desc")}
          </p>
        </Reveal>

        {/* 1 / 2 / 4 per row; the last row is centered */}
        <div className="mt-14 flex flex-wrap justify-center gap-5">
          {companies.map((c, i) => (
            <div
              key={c.slug}
              className="flex w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <CompanyCard company={c} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
