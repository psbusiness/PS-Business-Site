import { useT } from "@/i18n";
import { Reveal } from "./Reveal";

export function CallToAction() {
  const { t } = useT();
  return (
    <section className="py-24 lg:py-32">
      <Reveal margin="-80px" className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
          {t("home.cta.title.a")}{" "}
          <span className="italic text-gold-soft">{t("home.cta.title.b")}</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
          {t("home.cta.desc")}
        </p>
        <a
          href="#contato"
          className="mt-10 inline-flex items-center gap-3 bg-gold-gradient text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.2em] hover:shadow-gold transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
        >
          {t("home.cta.btn")} →
        </a>
      </Reveal>
    </section>
  );
}
