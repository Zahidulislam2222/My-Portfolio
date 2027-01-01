import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { render as renderPage } from "@/entry-server";
import { heroShowcase } from "@/config/hero.config";
import { orderedProjects, studioConfig, studioProjects, unlistedProjects } from "@/config/studio.config";
import { homeMeta, prerenderPages, projectMeta, seo } from "@/config/seo.config";

const publicFile = (url: string) => path.join(process.cwd(), "public", url.replace(/^\//, "").replace(/\?.*$/, ""));

// Width and height stand in the frame header of a JPEG (markers C0 to C2).
const jpegSize = (file: string) => {
  const bytes = readFileSync(file);
  for (let at = 2; bytes[at] === 0xff; at += 2 + bytes.readUInt16BE(at + 2))
    if (bytes[at + 1] >= 0xc0 && bytes[at + 1] <= 0xc2) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
  return [];
};

beforeAll(() => {
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.assign(window, { IntersectionObserver: NoopObserver, ResizeObserver: NoopObserver });
  window.scrollTo = () => {};
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  HTMLMediaElement.prototype.pause = () => {};
});

afterEach(() => {
  document.body.innerHTML = "";
  window.history.pushState({}, "", "/");
});

describe("crawlable pages", () => {
  const pages = prerenderPages();

  it("gives every project its own page with unique, snippet-length head text", () => {
    expect(pages.map((page) => page.path)).toEqual([
      "/",
      seo.work.path,
      ...orderedProjects.map((project) => `/work/${project.id}`),
      ...unlistedProjects.map((project) => `/work/${project.id}`),
      seo.notFound.path,
    ]);
    // Unlisted projects answer at their old address and stay out of search engines and the sitemap.
    expect(pages.filter((page) => page.noindex).map((page) => page.path)).toEqual([
      ...unlistedProjects.map((project) => `/work/${project.id}`),
      seo.notFound.path,
    ]);
    const indexable = pages.filter((page) => !page.noindex);
    expect(new Set(indexable.map((page) => page.title)).size).toBe(indexable.length);
    expect(new Set(indexable.map((page) => page.description)).size).toBe(indexable.length);
    for (const page of indexable) {
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
      expect(page.description.length, page.path).toBeGreaterThan(60);
      expect(page.title.length, page.path).toBeLessThanOrEqual(70);
    }
    expect(pages.find((page) => page.path === seo.notFound.path)?.noindex).toBe(true);
  });

  it("ships the generated preview and phone-size images for every cover", () => {
    for (const project of studioProjects.filter((item) => item.image)) {
      expect(existsSync(publicFile(projectMeta(project).image)), project.id).toBe(true);
      expect(existsSync(publicFile(project.image!.replace(/\.(webp|png)$/, "-720.webp"))), project.id).toBe(true);
    }
    for (const mode of heroShowcase.modes.filter((item) => item.image)) {
      for (const size of ["-720.webp", "-stage.webp"])
        expect(existsSync(publicFile(mode.image!.replace(/\.webp$/, size))), mode.id + size).toBe(true);
    }
    expect(existsSync(publicFile(seo.defaultImage))).toBe(true);
  });

  // LinkedIn, Facebook and WhatsApp remember a preview by its address: the same address keeps showing the old picture.
  it("gives every preview picture an address that changes with the picture", () => {
    for (const page of pages) {
      const picture = createHash("sha256").update(readFileSync(publicFile(page.image))).digest("hex");
      expect(page.image.split("?v=")[1], `${page.path}: run python scripts/make_web_images.py`).toBe(picture.slice(0, 8));
    }
  });

  it("shows every project page with its own preview picture, in the size that link previews expect", () => {
    for (const project of studioProjects.filter((item) => item.image))
      expect(projectMeta(project).image.split("?")[0]).toBe(`/og/${project.id}.jpg`);
    for (const page of pages) expect(jpegSize(publicFile(page.image)), page.path).toEqual([1200, 630]);
  });

  it("ties the home page to one person across profiles", () => {
    const [profile] = homeMeta().jsonLd as { "@type": string; mainEntity: { "@type": string; sameAs: string[]; name: string } }[];
    expect(profile["@type"]).toBe("ProfilePage");
    expect(profile.mainEntity["@type"]).toBe("Person");
    expect(profile.mainEntity.name).toBe("Zahidul Islam");
    expect(profile.mainEntity.sameAs).toEqual(
      expect.arrayContaining([expect.stringContaining("linkedin.com"), expect.stringContaining("github.com"), expect.stringContaining("upwork.com")]),
    );
    const worksFor = (profile.mainEntity as unknown as { worksFor: { name: string; url: string; sameAs: string[] } }).worksFor;
    expect(worksFor.name).toBe("MehZ Solution");
    expect(worksFor.url).toBe("https://mehzsolution.com/");
    expect(worksFor.sameAs.length).toBeGreaterThanOrEqual(7);
  });

  it("renders the real text into the server HTML for each route", () => {
    const voicebridge = renderPage("/work/voicebridge");
    const { problem, proof, limit } = studioProjects.find((project) => project.id === "voicebridge")!;
    expect(voicebridge).toMatch(/<h1[^>]*>VoiceBridge<\/h1>/);
    const text = new DOMParser().parseFromString(voicebridge, "text/html").body.textContent!;
    for (const words of [problem.split("\n\n")[0], proof, limit!]) expect(text).toContain(words);
    expect(voicebridge).toContain('href="/#projects"');
    expect(renderPage("/")).toContain(heroShowcase.heading);
    expect(renderPage("/work/not-a-project")).toContain("404");
  });

  it("lists the three groups on the Work page and leaves the unlisted projects out", () => {
    const work = new DOMParser().parseFromString(renderPage(seo.work.path), "text/html");
    const links = [...work.querySelectorAll("a.studio-work-item")].map((link) => link.getAttribute("href"));
    expect(links).toEqual(orderedProjects.map((project) => `/work/${project.id}`));
    const titles = [...work.querySelectorAll(".studio-work-group h2")].map((title) => title.firstChild?.textContent);
    expect(titles).toEqual(Object.values(studioConfig.labels.groups).map((group) => group.title));
  });

  it("gives an unlisted project its page without a place among its neighbours", () => {
    for (const project of unlistedProjects) {
      const page = new DOMParser().parseFromString(renderPage(`/work/${project.id}`), "text/html");
      expect(page.querySelector("h1")?.textContent).toBe(project.name);
      expect([...page.querySelectorAll(".studio-case-pager a")].map((link) => link.getAttribute("href")), project.id).toEqual([seo.work.path]);
    }
    const first = new DOMParser().parseFromString(renderPage(`/work/${orderedProjects[0].id}`), "text/html");
    expect([...first.querySelectorAll(".studio-case-pager a")].map((link) => link.getAttribute("href")))
      .toEqual([seo.work.path, `/work/${orderedProjects[1].id}`]);
  });

  it.each(["/", "/work", "/work/voicebridge", "/work/email-finder", "/404"])("hydrates %s without a mismatch", async (route) => {
    window.history.pushState({}, "", route);
    const root = document.createElement("div");
    root.innerHTML = renderPage(route);
    document.body.appendChild(root);
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const recoverable = vi.fn();
    await act(async () => {
      hydrateRoot(root, <App />, { onRecoverableError: recoverable });
    });
    expect(recoverable).not.toHaveBeenCalled();
    expect(errors.mock.calls.filter((call) => /hydrat|did not match/i.test(String(call[0])))).toEqual([]);
    errors.mockRestore();
  });
});
