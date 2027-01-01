import { afterEach, describe, expect, it } from "vitest";
import { seo } from "@/config/seo.config";
import { countVisit } from "@/lib/visit-counter";

const counters = () => [...document.head.querySelectorAll<HTMLScriptElement>(`script[src="${seo.visitCounter}"]`)];

describe("visit counter", () => {
  afterEach(() => counters().forEach((script) => script.remove()));

  it("counts nothing on this computer, in a preview or on another address", () => {
    countVisit();
    for (const origin of ["http://localhost:4174", "https://my-portfolio-git-x.vercel.app", "https://www.zahidul-islam.com"]) countVisit(origin);
    expect(counters()).toHaveLength(0);
  });

  it("asks the host of the live site for its counter, once per page load", () => {
    countVisit(seo.siteUrl);
    expect(counters()).toHaveLength(1);
    expect(counters()[0].defer).toBe(true);
    expect(new URL(counters()[0].src, seo.siteUrl).origin).toBe(window.location.origin); // never a third party
  });
});
