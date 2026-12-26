import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

const GA_ID = "G-0EPZ0G1KPM";
const CONSENT_KEY = "ps-cookies-consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Loads Google Analytics. Only called once the visitor has accepted cookies. */
function loadGtag() {
  if (document.getElementById("ga4-loader")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google only reads commands pushed as an `arguments` object; a plain
    // array is silently ignored and no event is ever sent.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
    functionality_storage: "granted",
    security_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });

  const s = document.createElement("script");
  s.id = "ga4-loader";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function trackPageView() {
  window.gtag?.("event", "page_view", {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function Analytics() {
  const { pathname, searchStr } = useLocation();

  useEffect(() => {
    if (!hasConsent()) return;
    loadGtag();
    trackPageView();
  }, [pathname, searchStr]);

  return null;
}

export function grantAnalyticsConsent() {
  const alreadyLoaded = !!document.getElementById("ga4-loader");
  loadGtag();
  window.gtag("consent", "update", { analytics_storage: "granted" });
  if (!alreadyLoaded) trackPageView();
}

export function denyAnalyticsConsent() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
}
