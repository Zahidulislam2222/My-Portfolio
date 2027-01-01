import { seo } from "@/config/seo.config";

/**
 * Vercel Web Analytics: the host counts page views, without cookies (free plan). Runs on the live address only, so
 * previews and tests are neither counted nor answered with a missing file. Every page of the site is a full page load,
 * so one call per load is enough.
 */
export function countVisit(origin: string = window.location.origin): void {
  if (origin !== seo.siteUrl) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = seo.visitCounter;
  document.head.append(script);
}
