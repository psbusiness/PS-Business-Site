import { useLocation, useNavigate } from "@tanstack/react-router";
import { homePath, langFromPath, useT, type Lang } from "@/i18n";

export function LanguageSwitcher({ onDark = false }: { onDark?: boolean }) {
  const { lang, setLang } = useT();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const onHome = langFromPath(pathname) !== undefined;

  const base = onDark ? "text-foreground/75" : "text-muted-foreground";
  const active = "text-foreground";
  // Start with the visible text, so voice control and screen readers match it.
  const labels: Record<Lang, string> = {
    pt: "PT – Português",
    es: "ES – Español (Paraguay)",
    en: "EN – English",
  };

  const choose = (l: Lang) => {
    setLang(l);
    // On the home page each language has its own address (/, /es, /en).
    if (onHome) navigate({ to: homePath(l), hash: hash || undefined, resetScroll: false });
  };

  const btn = (l: Lang, label: string) => (
    <button
      key={l}
      type="button"
      onClick={() => choose(l)}
      className={`inline-flex min-h-6 min-w-6 items-center justify-center text-xs uppercase tracking-[0.25em] transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft ${lang === l ? `${active} font-medium` : base}`}
      aria-pressed={lang === l}
      aria-label={labels[l]}
      lang={l === "pt" ? "pt-BR" : l === "es" ? "es" : "en"}
    >
      {label}
    </button>
  );

  const sep = (
    <span aria-hidden className={onDark ? "text-foreground/30" : "text-muted-foreground/50"}>
      /
    </span>
  );

  return (
    <div className="inline-flex items-center gap-2">
      {btn("pt", "PT")}
      {sep}
      {btn("es", "ES")}
      {sep}
      {btn("en", "EN")}
    </div>
  );
}
