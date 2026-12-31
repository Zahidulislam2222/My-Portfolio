import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import componentSource from "../components/studio/EngineeringStudio.tsx?raw";
import { privateName } from "./private-names";
import { portfolioConfig } from "../config/portfolio.config";
import { heroShowcase } from "../config/hero.config";
import { seo } from "../config/seo.config";
import { projectEvidence } from "../config/project-evidence.config";
import {
  studioConfig,
  studioProjects,
  orderedProjects,
  unlistedProjects,
  projectGroups,
  projectResources,
} from "../config/studio.config";

const byId = (id: string) => studioProjects.find((project) => project.id === id)!;
const typeOf = (id: string) => projectEvidence[id].engagement.type;
const published = (folder: string) => readdirSync(resolve(__dirname, "../../public", folder)).sort();

describe("engineering studio content contract", () => {
  it("gives every project a local image and distinguishes client illustrations", () => {
    for (const project of studioProjects) {
      expect(project.image, project.id).toMatch(/^\/studio\/[a-z0-9-]+\.(?:png|webp)$/);
      const file = resolve(__dirname, "../../public", `.${project.image}`);
      expect(existsSync(file), project.id).toBe(true);
      const bytes = readFileSync(file);
      expect(bytes.length, project.id).toBeGreaterThan(1000);
      expect(bytes.subarray(0, 4).toString("hex"), project.id).toMatch(/^(?:52494646|89504e47)$/);
      if (typeOf(project.id) === "Client project") {
        expect(["illustration", "reference"], project.id).toContain(project.imageKind);
      }
      if (project.imageKind === "illustration") expect(project.imageAlt, project.id).toMatch(/^Illustration of /);
      if (project.imageKind !== "screenshot") expect(project.imageAlt, project.id).toBeTruthy();
    }
  });

  it("puts every project exactly once in a group or on the unlisted list", () => {
    const { order, unlisted, front, more, glow } = studioConfig.spotlight;
    expect([...order, ...unlisted].sort()).toEqual(studioProjects.map((project) => project.id).sort());
    expect(orderedProjects.map((project) => project.id)).toEqual(order);
    expect(unlistedProjects.map((project) => project.id)).toEqual(unlisted);
    expect(projectGroups.map((group) => group.projects.length)).toEqual([front, more, order.length - front - more]);
    expect(projectGroups.flatMap((group) => group.projects.map((project) => project.id))).toEqual(order);
    for (const id of glow) expect(order.slice(0, front), id).toContain(id);
  });

  // The owner-approved plan of December 31, 2026. mehzsolution.com shows the same nine in the same order;
  // its import script stops when this list and that site differ.
  it("shows the agreed nine projects first, under the agreed names", () => {
    expect(projectGroups[0].projects.map((project) => project.name)).toEqual([
      "ReplyLatch",
      "VoiceBridge",
      "Paid booking for a law firm",
      "Local business directory",
      "Creator's video assistant",
      "Hacked hosting, cleaned",
      "Riz Doré",
      "Solvane",
      "Business Connector",
    ]);
  });

  it("publishes only the pictures and documents that a page uses", () => {
    const small = (image: string) => image.replace(/\.(webp|png)$/, "-720.webp");
    const phone = (image: string) => image.replace(/\.webp$/, "-stage.webp");
    const hero = heroShowcase.modes.flatMap((mode) => ("image" in mode ? [mode.image, small(mode.image), phone(mode.image)] : []));
    const pictures = new Set([...studioProjects.flatMap(({ image }) => [image, small(image)]), ...hero].map((path) => path.replace("/studio/", "")));
    expect(published("studio")).toEqual([...pictures].sort());
    const documents = Object.values(projectEvidence).flatMap(({ document }) => document?.file ?? []);
    expect(published("docs")).toEqual([...new Set(documents)].sort());
    // home.jpg is the preview that older shared links still show.
    const previews = [...studioProjects.map(({ id }) => `${id}.jpg`), seo.defaultImage.replace("/og/", ""), "home.jpg"];
    expect(published("og")).toEqual(previews.sort());
    // Nothing else lies beside the folders: an old CV put here would be online again.
    expect(published("")).toEqual([
      "apple-touch-icon.png", "docs", "favicon.ico", "fonts", "icon-192.png", "og", "og-image.png", "robots.txt", "studio",
      "zahidul-portrait-192.webp", "zahidul-portrait-384.webp",
    ]);
  });

  it("keeps all six contact methods configured with the correct protocols", () => {
    expect(studioConfig.contactChannels.map(channel => channel.id)).toEqual(["email", "linkedin", "upwork", "github", "phone", "whatsapp"]);
    const channels = Object.fromEntries(studioConfig.contactChannels.map(channel => [channel.id, channel]));
    expect(portfolioConfig.personal.email).toBe("hello@zahidul-islam.com");
    expect(channels.email.href).toBe(`mailto:${portfolioConfig.personal.email}`);
    expect(channels.phone.href).toBe(`tel:${portfolioConfig.personal.phone}`);
    expect(channels.linkedin.href).toBe(portfolioConfig.socials.linkedin);
    expect(channels.upwork.href).toBe(`${portfolioConfig.upworkProfileUrl}?mp_source=share`);
    expect(channels.github.href).toBe(portfolioConfig.socials.github);
    expect(new URL(channels.whatsapp.href).pathname.slice(1)).toBe(portfolioConfig.personal.whatsapp.replace(/\D/g, ""));
    expect(studioConfig.contactChannels.every(channel => channel.external ? channel.href.startsWith("https://") : /^(mailto|tel):/.test(channel.href))).toBe(true);
    expect(studioConfig.labels.contactBody).toContain("a personal answer within one working day");
  });

  it("preserves every client review and uses verbatim excerpts", () => {
    // Check numbers of the reviews as published since November 30, 2026: one changed word fails here.
    expect(studioConfig.reviews.map(({ content }) => createHash("sha256").update(content).digest("hex").slice(0, 16))).toEqual([
      "d01f0455e9f1d3b5",
      "362b983f467d5164",
      "b80baf2791fe4399",
      "e62ca198d9721e11",
    ]);
    for (const review of studioConfig.reviews) {
      expect(review.content).toContain(review.excerpt);
      expect(review.excerpt.length).toBeGreaterThan(15);
    }
    expect(studioConfig.reviewUrl).toBe(portfolioConfig.upworkProfileUrl);
    // The law firm's review comes first and names neither the client nor the business (owner rule).
    const direct = studioConfig.reviews.filter(review => !review.upwork);
    expect(direct).toHaveLength(1);
    expect(studioConfig.reviews[0]).toBe(direct[0]);
    expect(JSON.stringify(direct[0])).not.toMatch(privateName("directClient"));
    expect(studioConfig.labels.reviewAuthorDirect).toBe("Joined from the client's own messages");
    // That client never gave stars, so no review carries a number here.
    for (const review of studioConfig.reviews) expect(review).not.toHaveProperty("rating");
    expect(direct[0].tags.length).toBeGreaterThan(0);
    // The hero quote stays the flagged Upwork review wherever it sits in the list.
    expect(studioConfig.reviews.filter(review => review.heroProof)).toHaveLength(1);
    expect(studioConfig.reviews.find(review => review.heroProof)?.upwork).toBe(true);
    expect(studioConfig.navigation.some(item => item.href === "#testimonials")).toBe(true);
    expect(JSON.stringify(studioConfig.reviews.map(({ tags }) => tags))).not.toMatch(/cost-?effective|cheap/i);
  });

  it("tells every project in full, in short lines, with at least two cases", () => {
    expect(Object.keys(projectEvidence)).toHaveLength(studioProjects.length);
    expect(new Set(studioProjects.map((project) => project.summary)).size).toBe(studioProjects.length);
    for (const project of studioProjects) {
      const evidence = projectEvidence[project.id];
      expect(project.summary.length, project.id).toBeLessThanOrEqual(158);
      expect(project.proof.length, project.id).toBeLessThanOrEqual(175);
      expect(project.evidence.length, project.id).toBeGreaterThan(10);
      expect(evidence.challenges.length, project.id).toBeGreaterThanOrEqual(2);
      // The status line opens with the kind of project, so a card can never blur client work and own work.
      const opening = { "My product": /^On sale/, "Client project": /^Client project/, "Independent build": /^Independent build/ }[evidence.engagement.type];
      expect(project.status, project.id).toMatch(opening);
    }
  });

  it("offers our own software as products, with the product page, a private look and the shop", () => {
    const products = studioProjects.filter((project) => typeOf(project.id) === "My product").map((project) => project.id);
    expect(products).toEqual(["replylatch", "voicebridge"]);
    for (const id of products) {
      const { productUrl, shopUrl, liveUrl, links } = projectResources(id);
      expect(productUrl).toBe(`https://mehzsolution.com/software/${id}/`);
      expect(shopUrl).toBe(`https://zahidul2.gumroad.com/l/${id}`);
      expect(new URL(liveUrl!).protocol).toBe("https:");
      // Both repositories are private: a source link would lead visitors to a 404.
      expect(links, id).toEqual([]);
    }
    for (const project of studioProjects.filter(({ id }) => !products.includes(id))) {
      expect(projectResources(project.id).productUrl, project.id).toBeUndefined();
      expect(projectResources(project.id).shopUrl, project.id).toBeUndefined();
    }
  });

  it("uses current, own-domain destinations and links nothing that visitors cannot open", () => {
    for (const [id, host] of [
      ["riz-dore", "riz-dore"], ["solvane", "solvane"], ["mediconnect-v3", "mediconnect"], ["chronos", "chronos"],
      ["healthcode-analysis", "healthcodeanalysis"], ["equipcert", "equipcert"], ["regenai-shopify", "regenai"],
      ["fleetwright", "fleetwright"], ["vericommerce-ai", "vericommerce"], ["praxisforge-ai", "praxisforge"],
      ["synqharbor-ai", "synqharbor"], ["adrevora-ai", "adrevora"], ["vitalprobe", "vitalprobe"],
    ]) expect(projectResources(id).liveUrl, id).toBe(`https://${host}.zahidul-islam.com/`);
    // Kindred Grove is behind a Shopify password; the dental site still has to be published with its corrected text.
    for (const id of ["kindred-grove", "everyday-dental-surgery"]) expect(projectResources(id).liveUrl, id).toBeUndefined();
    // Private repositories and client systems have no link.
    for (const id of ["adrevora-ai", "self-hosted-email-infrastructure", "agentic-environment"]) expect(projectResources(id).links, id).toEqual([]);
    for (const project of studioProjects) {
      const { liveUrl, links } = projectResources(project.id);
      expect(liveUrl ?? "", project.id).not.toMatch(/\.pages\.dev|\.vercel\.app|\.web\.app|\.workers\.dev|\.myshopify\.com/);
      for (const url of [liveUrl, ...links.map((link) => link.url)].filter(Boolean)) expect(new URL(url!).protocol, project.id).toBe("https:");
      if (typeOf(project.id) === "Client project") expect(links, project.id).toEqual([]);
    }
  });

  // Owner rule (October 26): no "demo" or "fictional" labels, and nothing "pending". Say what is true instead.
  it("keeps weak labels out of every visible text", () => {
    const labels = /\b(demo\w*|fictional|mock-?ups?|synthetic|concepts?|illustrative|prototypes?|pending)\b/i;
    const { reviews, ...settings } = studioConfig;
    expect(reviews.length).toBeGreaterThan(0); // the clients' own words are quoted as written
    for (const [name, text] of Object.entries({ studioProjects, projectEvidence, settings, heroShowcase, seo, projects: portfolioConfig.projects }))
      expect(JSON.stringify(text).match(labels)?.[0], name).toBeUndefined();
  });

  // What two readers from outside found on January 1, 2027. Each rule is tried on the old sentence first.
  it.each([
    ["a page count without its date", /\b19\d of 196 pages(?![^."]*December 2026)/, "192 of 196 pages score 90+ on phones."],
    ["a promise the default settings break", /every new lead/i, "Answers every new lead, then follows up."],
    ["a client's name cut to letters", /\bRGP\b/, "RGP"],
    ["two spellings of one word", /\bcolors?\b|\bcatalogs?\b/i, "More than 200 weak color contrasts"],
  ])("never shows %s", (_name, rule, old) => {
    expect(old).toMatch(rule);
    const { reviews, ...settings } = studioConfig;
    expect(reviews.length).toBeGreaterThan(0); // the clients' own words are quoted as written
    for (const [name, text] of Object.entries({ studioProjects, projectEvidence, settings, heroShowcase, seo }))
      expect(JSON.stringify(text).match(rule)?.[0], name).toBeUndefined();
  });

  it("offers our software to nobody with patient data", () => {
    const clinics = /clinic|dentist|dental/i;
    expect("For businesses that miss calls: clinics, salons").toMatch(clinics);
    for (const id of ["replylatch", "voicebridge"]) expect(JSON.stringify([byId(id), projectEvidence[id]]), id).not.toMatch(clinics);
  });

  it("ends a page with at most two short sentences about limits", () => {
    for (const { id, limit = "" } of studioProjects) expect(limit.split(/[.!?](?:\s|$)/).filter(Boolean).length, id).toBeLessThanOrEqual(2);
  });

  it("keeps the honest limit of the projects that need one", () => {
    for (const [id, words] of [
      ["replylatch", "no customer stories yet"],
      ["voicebridge", "not for emergency calls or for patient data under HIPAA"],
      ["local-business-directory", "Stripe's test mode so far"],
      ["riz-dore", "test payments only"],
      ["solvane", "test payments only"],
      ["business-connector", "no customer uses it yet"],
      ["mediconnect-v3", "It treats no patients"],
      ["chronos", "nothing is shipped"],
      ["regenai-shopify", "Ordering is not open"],
      ["vericommerce-ai", "no shop uses it yet"],
      ["healthcode-analysis", "does not recognise every emergency"],
      ["adrevora-ai", "No customer's data is in it"],
      ["secure-hybrid-ai-hub", "The first stage is not finished"],
      ["everyday-dental-surgery", "not a real practice"],
    ]) expect(byId(id).limit, id).toContain(words);
  });

  it("drops the old job titles, skill lists and prices from the files a visitor downloads", () => {
    // Client reviews are quoted as written, so they are left out here.
    const { testimonials, ...settings } = portfolioConfig;
    const { reviews, ...studio } = studioConfig;
    expect(reviews).toBe(testimonials);
    const shipped = JSON.stringify({ settings, studio, heroShowcase, seo });
    expect(shipped).not.toMatch(/AI (?:&|and) Automation Engineer|AI Automation Engineer|Full[- ]Stack Engineer|Cloud Architect|cost-?effective|\/hour|per hour|\/hr\b/i);
    expect(shipped).not.toMatch(/\$\s?\d/);
  });

  it("keeps paid provider configuration and credential material out of the browser component", () => {
    expect(componentSource).not.toMatch(
      /https?:\/\/|(?:openai|bytedance)\/|import\.meta\.env|process\.env/,
    );
    expect(componentSource).not.toMatch(
      /sk-[a-zA-Z0-9_-]{16,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    );
  });

  it("leads to the three doors of MehZ Solution", () => {
    const { links, contactUrl, href } = studioConfig.agency;
    expect(links.map(link => link.id)).toEqual(["website", "software", "agencies"]);
    expect(links[0].href).toBe(href);
    for (const url of [contactUrl, ...links.map(link => link.href)]) expect(new URL(url).hostname).toBe("mehzsolution.com");
    expect(contactUrl).toBe("https://mehzsolution.com/contact/");
  });
});
