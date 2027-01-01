import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { countVisit } from "@/lib/visit-counter";

const scripts = () => [...document.head.querySelectorAll<HTMLScriptElement>("script")];

describe("visit counter", () => {
  afterEach(() => scripts().forEach((script) => script.remove()));

  it("counts nothing on this computer, in a preview or on another address", () => {
    countVisit();
    for (const origin of ["http://localhost:4174", "https://my-portfolio-git-x.vercel.app", "https://www.zahidul-islam.com"]) countVisit(origin);
    expect(scripts()).toHaveLength(0);
  });

  it("asks the host of the live site for its counter, once per page load", () => {
    countVisit("https://zahidul-islam.com");
    // Written out on purpose: Vercel serves its counter at this address only, and a typing error would stop the counting unnoticed.
    expect(scripts().map((script) => script.getAttribute("src"))).toEqual(["/_vercel/insights/script.js"]);
    expect(scripts()[0].defer).toBe(true);
  });

  it("is started by the first file of every page", () => {
    expect(readFileSync("src/main.tsx", "utf8")).toMatch(/^countVisit\(\);\r?$/m);
  });
});
