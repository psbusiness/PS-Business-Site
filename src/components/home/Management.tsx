import handshakeImg from "@/assets/ps-handshake.webp";
import { useT } from "@/i18n";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function Management() {
  const { t } = useT();
  return (
    <section className="py-24 sm:py-28 lg:py-40 bg-cream">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        <Reveal margin="-80px" className="md:col-span-5">
          <div className="overflow-hidden aspect-[4/5] max-h-[520px] shadow-elegant">
            <img
              src={handshakeImg}
              width={1024}
              height={1024}
              alt={t("img.handshake")}
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal margin="-80px" className="md:col-span-7">
          <SectionTag className="mb-6">{t("tag.management")}</SectionTag>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-balance mb-8">
            {t("home.mgmt.title")}
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>{t("home.mgmt.p1")}</p>
            <p>{t("home.mgmt.p2")}</p>
            <p className="text-muted-foreground">{t("home.mgmt.p3")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
