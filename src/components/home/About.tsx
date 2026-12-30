import officeImg from "@/assets/ps-office.webp";
import { useT } from "@/i18n";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function About() {
  const { t } = useT();
  return (
    <section id="sobre" className="bg-cream py-28 lg:py-36 -scroll-mt-4">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal margin="-80px">
          <SectionTag className="mb-8">{t("tag.about")}</SectionTag>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-balance max-w-4xl">
            {t("about.hero.title.a")}{" "}
            <span className="italic text-gold-soft">{t("about.hero.title.b")}</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <Reveal className="md:col-span-7 space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
            <p className="text-gold-soft/80 italic font-display text-xl">{t("about.p4")}</p>
          </Reveal>

          <Reveal className="md:col-span-5">
            <div className="overflow-hidden aspect-[4/5] shadow-elegant">
              <img
                src={officeImg}
                width={1024}
                height={1024}
                alt={t("img.office")}
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <SectionTag className="mb-6">{t("tag.opExcellence")}</SectionTag>
            <h3 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              {t("about.op.title")}
            </h3>
          </div>
          <div className="md:col-span-7 space-y-6 text-base leading-relaxed text-foreground/80">
            <p>{t("about.op.p1")}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4">
              {[
                t("about.op.l1"),
                t("about.op.l2"),
                t("about.op.l3"),
                t("about.op.l4"),
                t("about.op.l5"),
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-2 h-px w-6 bg-gold/50 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-muted-foreground">{t("about.op.p2")}</p>
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <h3 className="font-display text-3xl md:text-4xl leading-tight text-balance max-w-3xl">
            {t("about.global.titleA")}{" "}
            <span className="italic text-gold-soft">{t("about.global.titleB")}</span>
          </h3>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-base leading-relaxed text-foreground/80 max-w-4xl">
            <p>{t("about.global.p1")}</p>
            <p>{t("about.global.p2")}</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-[1px] bg-border/50">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-cream p-6 lg:p-8">
                <h4 className="font-display text-xl mb-2">{t(`about.global.b${n}.t`)}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`about.global.b${n}.d`)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
