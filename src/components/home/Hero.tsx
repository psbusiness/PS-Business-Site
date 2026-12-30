import * as m from "framer-motion/m";
import skylineBg from "@/assets/ps-skyline.webp";
import { useT } from "@/i18n";
import { fadeUp } from "./motion";

export function Hero() {
  const { t } = useT();
  return (
    <section className="relative bg-noir text-foreground overflow-hidden min-h-[100svh] flex items-center -scroll-mt-4">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${skylineBg})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/25 to-black/90"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-24 sm:pt-44 sm:pb-32 lg:pt-40 lg:pb-40">
        <div className="max-w-3xl">
          <m.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="flex items-center gap-3 mb-8"
          >
            <span className="h-px w-12 bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold-soft">
              {t("tag.group")}
            </span>
          </m.div>

          <m.h1
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-tight text-balance"
          >
            {t("home.hero.title.a")}{" "}
            <span className="italic text-gold-soft">{t("home.hero.title.b")}</span>{" "}
            {t("home.hero.title.c")}
          </m.h1>

          <m.p
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-10 max-w-xl text-lg sm:text-xl text-white/75 leading-relaxed text-pretty"
          >
            {t("home.hero.subtitle")}
          </m.p>

          <m.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-5"
          >
            <a
              href="#empresas"
              className="group inline-flex max-w-full items-center gap-3 bg-gold-gradient text-primary-foreground px-8 py-4 text-sm uppercase tracking-[0.2em] hover:shadow-gold transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
            >
              {t("home.hero.ctaCompanies")}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-white/8 hover:border-gold-soft/60 transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
            >
              {t("home.hero.ctaAbout")}
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
}
