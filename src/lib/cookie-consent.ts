const KEY = "ps-cookies-consent";
const OPEN_EVENT = "ps-open-cookie-prefs";

export type Consent = "accepted" | "rejected";

/** The visitor's saved choice, or null when there is none (or storage is blocked). */
export function readConsent(): Consent | null {
  try {
    return localStorage.getItem(KEY) as Consent | null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Storage blocked: the choice lasts only for this page.
  }
}

/** Reopens the cookie banner (link in the footer). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookiePreferences(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
