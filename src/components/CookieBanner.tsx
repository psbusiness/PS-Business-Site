import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/i18n";
import { denyAnalyticsConsent, grantAnalyticsConsent } from "@/lib/analytics";
import {
  onOpenCookiePreferences,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/cookie-consent";

export function CookieBanner() {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  const [reopened, setReopened] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
  }, []);

  useEffect(() => {
    const open = () => {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setReopened(true);
      setVisible(true);
    };
    return onOpenCookiePreferences(open);
  }, []);

  useEffect(() => {
    if (visible && reopened) dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, [visible, reopened]);

  const close = () => {
    setVisible(false);
    if (reopened) {
      setReopened(false);
      returnFocusRef.current?.focus();
    }
  };

  const decide = (value: Consent) => {
    saveConsent(value);
    if (value === "accepted") grantAnalyticsConsent();
    else denyAnalyticsConsent();
    close();
  };

  if (!visible) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-label={t("footer.cookies")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && reopened) close();
      }}
      className="fixed bottom-0 left-0 right-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6"
    >
      <div className="max-w-5xl mx-auto bg-card/95 backdrop-blur-md border border-border/60 shadow-elegant p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed flex-1">
          {t("cookies.text")}{" "}
          <Link
            to="/privacidade"
            className="underline underline-offset-4 hover:text-gold-soft transition-colors"
          >
            {t("cookies.more")}
          </Link>
          .
        </p>
        <div className="flex flex-wrap items-center gap-3 md:flex-nowrap md:shrink-0">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="text-xs uppercase tracking-[0.2em] px-4 py-2.5 border border-border hover:border-foreground/40 transition-colors"
          >
            {t("cookies.reject")}
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="text-xs uppercase tracking-[0.2em] px-4 py-2.5 bg-gold-gradient text-primary-foreground hover:shadow-gold transition-all"
          >
            {t("cookies.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
