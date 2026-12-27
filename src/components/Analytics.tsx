import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { trackPageViewWithConsent } from "@/lib/analytics";

export function Analytics() {
  const { pathname, searchStr } = useLocation();

  useEffect(() => {
    trackPageViewWithConsent();
  }, [pathname, searchStr]);

  return null;
}
