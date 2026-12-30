import * as m from "framer-motion/m";
import { useT } from "@/i18n";
import { fadeUp } from "./motion";
import { SectionTag } from "./SectionTag";

export function Principles() {
  const { t } = useT();
  return (
    <section className="py-28 lg:py-36">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          variants={fadeUp}
        >
          <SectionTag className="mb-10">{t("tag.principles")}</SectionTag>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl leading-snug text-balance max-w-4xl text-foreground/90 font-normal">
            {t("home.principles.lead")}
          </h2>
        </m.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border/50">
          {[
            { n: "01", t: t("home.p1.t"), d: t("home.p1.d") },
            { n: "02", t: t("home.p2.t"), d: t("home.p2.d") },
            { n: "03", t: t("home.p3.t"), d: t("home.p3.d") },
            { n: "04", t: t("home.p4.t"), d: t("home.p4.d") },
          ].map((p, i) => (
            <m.div
              key={p.n}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={i}
              variants={fadeUp}
              className="bg-background p-8 lg:p-10 group hover:bg-card transition-colors duration-500"
            >
              <div className="font-display text-gold-soft text-sm tracking-[0.3em] mb-6 group-hover:text-foreground transition-colors duration-500">
                {p.n}
              </div>
              <h3 className="font-display text-2xl mb-3">{p.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
