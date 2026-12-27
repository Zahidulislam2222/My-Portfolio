import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import componentSource from "../components/studio/EngineeringStudio.tsx?raw";
import { privateName } from "./private-names";
import { portfolioConfig } from "../config/portfolio.config";
import { projectEvidence } from "../config/project-evidence.config";
import {
  studioConfig,
  studioProjects,
  orderedProjects,
  projectResources,
} from "../config/studio.config";

describe("engineering studio content contract", () => {
  it("gives every project a local image and distinguishes client illustrations", () => {
    for (const project of studioProjects) {
      expect(project.image, project.id).toMatch(/^\/studio\/[a-z0-9-]+\.(?:png|webp)$/);
      const file = resolve(__dirname, "../../public", `.${project.image}`);
      expect(existsSync(file), project.id).toBe(true);
      const bytes = readFileSync(file);
      expect(bytes.length, project.id).toBeGreaterThan(1000);
      expect(bytes.subarray(0, 4).toString("hex"), project.id).toMatch(/^(?:52494646|89504e47)$/);
      if (projectEvidence[project.id].engagement.type === "Client project") {
        expect(["illustration", "reference"], project.id).toContain(project.imageKind);
        if (project.imageKind === "illustration") expect(project.imageAlt, project.id).toMatch(/^Illustration of /);
      }
      if (project.imageKind !== "screenshot") expect(project.imageAlt, project.id).toBeTruthy();
    }
  });
  it("lists every project exactly once in the published order", () => {
    expect([...studioConfig.spotlight.order].sort()).toEqual(studioProjects.map((project) => project.id).sort());
    expect(orderedProjects.map((project) => project.id)).toEqual(studioConfig.spotlight.order);
    for (const id of studioConfig.spotlight.glow) expect(studioConfig.spotlight.order, id).toContain(id);
  });
  it("keeps all six contact methods configured with the correct protocols", () => {
    expect(studioConfig.contactChannels.map(channel => channel.id)).toEqual(["email", "linkedin", "upwork", "phone", "whatsapp", "github"]);
    const byId = Object.fromEntries(studioConfig.contactChannels.map(channel => [channel.id, channel]));
    expect(byId.email.href).toBe(`mailto:${portfolioConfig.personal.email}`);
    expect(byId.phone.href).toBe(`tel:${portfolioConfig.personal.phone}`);
    expect(byId.linkedin.href).toBe(portfolioConfig.socials.linkedin);
    expect(byId.upwork.href).toBe(`${portfolioConfig.upworkProfileUrl}?mp_source=share`);
    expect(new URL(byId.whatsapp.href).pathname.slice(1)).toBe(portfolioConfig.personal.whatsapp.replace(/\D/g, ""));
    expect(studioConfig.contactChannels.every(channel => channel.external ? channel.href.startsWith("https://") : /^(mailto|tel):/.test(channel.href))).toBe(true);
  });
  it("preserves every existing client review and uses verbatim excerpts", () => {
    expect(studioConfig.reviews).toHaveLength(portfolioConfig.testimonials.length);
    for (const [i, review] of studioConfig.reviews.entries()) {
      expect(review.content).toBe(portfolioConfig.testimonials[i].content);
      expect(review.content).toContain(review.excerpt);
      expect(review.excerpt.length).toBeGreaterThan(15);
    }
    expect(studioConfig.reviewUrl).toBe(portfolioConfig.upworkProfileUrl);
    // The direct-client review names neither the client nor the business (owner rule).
    const direct = studioConfig.reviews.filter(review => !review.upwork);
    expect(direct).toHaveLength(1);
    expect(JSON.stringify(direct[0])).not.toMatch(privateName("directClient"));
    expect(direct[0].tags.length).toBeGreaterThan(0);
    // The hero quote stays the flagged Upwork review wherever it sits in the list.
    expect(studioConfig.reviews.filter(review => review.heroProof)).toHaveLength(1);
    expect(studioConfig.reviews.find(review => review.heroProof)?.upwork).toBe(true);
    expect(studioConfig.navigation.some(item => item.href === "#testimonials")).toBe(true);
    for (const project of studioProjects.filter(item => item.featured)) {
      expect(studioConfig.projectHighlights[project.id].length).toBeGreaterThan(20);
    }
  });
  it("keeps project identity unique and every project discoverable by a filter", () => {
    expect(new Set(studioProjects.map((project) => project.id)).size).toBe(
      studioProjects.length,
    );
    expect(studioProjects.length).toBe(Object.keys(projectEvidence).length);
    for (const project of studioProjects) {
      expect(studioConfig.labels.filters).toContain(project.category);
      expect(project.status.length).toBeGreaterThan(5);
      expect(project.evidence.length).toBeGreaterThan(10);
      expect(project.detail.length).toBeGreaterThan(80);
    }
  });

  it("uses current document-verified destinations for migrated projects", () => {
    expect(projectResources("mediconnect-v3").liveUrl).toBe(
      "https://mediconnect.zahidul-islam.com/",
    );
    expect(projectResources("chronos").liveUrl).toBe(
      "https://chronos.zahidul-islam.com/",
    );
    expect(projectResources("healthcode-analysis").liveUrl).toBe(
      "https://healthcodeanalysis.zahidul-islam.com/",
    );
    expect(projectResources("equipcert").liveUrl).toBe(
      "https://equipcert.zahidul-islam.com/",
    );
    expect(projectResources("everyday-dental-surgery").liveUrl).toBe(
      "https://dental.zahidul-islam.com/",
    );
    expect(projectResources("regenai-shopify").liveUrl).toBe(
      "https://regenai.zahidul-islam.com/",
    );
    expect(projectResources("fleetwright").liveUrl).toBe(
      "https://fleetwright.zahidul-islam.com/",
    );
    // Kindred's subdomain is a Shopify password page; no live link until it opens.
    expect(projectResources("kindred-grove").liveUrl).toBeUndefined();
    for (const project of studioProjects) {
      const url = projectResources(project.id).liveUrl ?? "";
      expect(url, project.id).not.toMatch(
        /\.pages\.dev|\.vercel\.app|\.web\.app|\.workers\.dev|\.myshopify\.com/,
      );
    }
    for (const project of studioProjects) {
      const resources = projectResources(project.id);
      for (const link of resources.links)
        expect(new URL(link.url).protocol).toBe("https:");
      if (resources.liveUrl)
        expect(new URL(resources.liveUrl).protocol).toBe("https:");
    }
  });

  // Owner rule (October 26): no "demo" or "fictional" labels. The facts behind them stay in
  // each detail: no real patient data, test-only payments and the open delivery gates.
  it("preserves material implementation boundaries without demo labels", () => {
    const labels = /\b(demo\w*|fictional|mock-?ups?|synthetic|concepts?|illustrative|prototypes?)\b/i;
    for (const project of studioProjects) {
      for (const field of [project.name, project.summary, project.status, project.detail, project.domain])
        expect(field, project.id).not.toMatch(labels);
    }
    for (const [id, evidence] of Object.entries(projectEvidence)) expect(JSON.stringify(evidence), id).not.toMatch(labels);
    // The legacy project list still ships in the page bundle, so it follows the same rule.
    for (const project of portfolioConfig.projects) expect(JSON.stringify(project), project.id).not.toMatch(labels);
    const dental = studioProjects.find((project) => project.id === "everyday-dental-surgery");
    expect(dental?.summary).toMatch(/^Independent build/);
    expect(dental?.summary).toContain("No real patient records");
    expect(dental?.detail).toContain("not a client project and not a real practice");
    expect(dental?.detail).toContain("Message sending is switched off");
    expect(dental?.detail).toContain("No real patient data is collected");
    expect(studioProjects.find((project) => project.id === "chronos")?.detail).toContain("Payments stay in Stripe test mode and nothing is shipped");
    expect(studioProjects.find((project) => project.id === "secure-hybrid-ai-hub")?.detail).toContain("end-to-end acceptance remain incomplete");
    expect(studioProjects.find((project) => project.id === "mediconnect-v3")?.detail).toContain("clinical acceptance remain open");
    const regenai = studioProjects.find((project) => project.id === "regenai-shopify");
    expect(regenai?.detail).toContain("Ordering is not open yet");
    expect(regenai?.detail).toContain("one refund of $149.00 in Shopify's test mode");
    expect(regenai?.detail).toContain("refunds and email replies are switched off on the live site");
    const kindred = studioProjects.find((project) => project.id === "kindred-grove");
    expect(kindred?.detail).toContain("not shown to visitors yet");
    expect(kindred?.detail).toContain("prevent real orders");
    expect(
      studioProjects.find((project) => project.id === "kindred-grove")?.status,
    ).toContain("password protected");
    const voicebridge = studioProjects.find((project) => project.id === "voicebridge");
    expect(voicebridge?.detail).toContain("The Vapi path, phone numbers");
    expect(voicebridge?.detail).toContain("clearly labelled test voice");
    expect(voicebridge?.detail).toContain("not a reliability or capacity measurement");
    expect(voicebridge?.detail).toContain("7 of 8 is still below the 90% target");
    expect(projectResources("voicebridge").liveUrl).toBe("https://voicebridge.zahidul-islam.com/");
    // The repository has been private since December 26, 2026: no source link, or visitors get a 404.
    expect(projectResources("voicebridge").links).toEqual([]);
    const fleetwright = studioProjects.find((project) => project.id === "fleetwright");
    expect(fleetwright?.status).toContain("signed and verified file by file");
    expect(fleetwright?.detail).toMatch(/destinations I own/);
    expect(fleetwright?.detail).toContain("289 tests with six accounted skips");
    expect(fleetwright?.detail).toContain("there is no single clean full-suite run yet");
    expect(fleetwright?.detail).toMatch(/arbitrary-site execution.*design targets, not measurements/);
  });

  it("keeps paid provider configuration and credential material out of the browser component", () => {
    expect(componentSource).not.toMatch(
      /https?:\/\/|(?:openai|bytedance)\/|import\.meta\.env|process\.env/,
    );
    expect(componentSource).not.toMatch(
      /sk-[a-zA-Z0-9_-]{16,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    );
  });

  it("keeps the new evidence and agent platforms scoped to their verified operations", () => {
    const commerce = studioProjects.find(project => project.id === "vericommerce-ai");
    const praxis = studioProjects.find(project => project.id === "praxisforge-ai");
    expect(commerce?.featured).toBe(true);
    expect(commerce?.detail).toMatch(/published to one Shopify development store/);
    expect(commerce?.detail).toMatch(/none of the trained models is served yet/);
    expect(commerce?.detail).toMatch(/12 of 16 with one critical answer/);
    expect(commerce?.detail).toMatch(/currently paused by the kill switch/);
    const health = studioProjects.find(({ id }) => id === "healthcode-analysis");
    expect(health?.detail).toMatch(/recognised 21 of 30 emergencies/);
    expect(commerce?.detail).toMatch(/future targets, not measurements/);
    expect(praxis?.featured).toBe(true);
    expect(praxis?.detail).toMatch(/Two targets were missed/);
    expect(praxis?.detail).toMatch(/limited to accounts and recipients I control/);
    for (const [id, host, repo] of [
      ["vericommerce-ai", "vericommerce", "VeriCommerce-AI"],
      ["praxisforge-ai", "praxisforge", "PraxisForge-AI"],
    ]) {
      expect(projectResources(id).liveUrl).toBe(`https://${host}.zahidul-islam.com/`);
      expect(projectResources(id).links).toContainEqual({label: "Source code", url: `https://github.com/Zahidulislam2222/${repo}`});
      expect(projectEvidence[id].document.file).toBe(`${id}-technical-overview.pdf`);
      expect(projectEvidence[id].engagement.type).toBe("Independent build");
    }
  });

  it("adds the video studio and mail infrastructure with their stated boundaries", () => {
    const video = studioProjects.find(project => project.id === "project-video-studio");
    const mail = studioProjects.find(project => project.id === "self-hosted-email-infrastructure");

    expect(video?.detail).toMatch(/no hosted service/);
    expect(projectResources("project-video-studio").links).toContainEqual({label: "Source code", url: "https://github.com/Zahidulislam2222/project-video-studio"});
    expect(mail?.detail).toContain("not highly available");
    expect(mail?.detail).toMatch(/do not guarantee inbox placement/);
    expect(projectResources("self-hosted-email-infrastructure").links).toHaveLength(0);
    for (const id of ["project-video-studio", "self-hosted-email-infrastructure"]) {
      expect(projectEvidence[id].engagement.type).toBe("Independent build");
      expect(existsSync(resolve(__dirname, "../../public/docs", projectEvidence[id].document.file)), id).toBe(true);
    }
  });

  it("links every social profile over HTTPS with a distinct platform", () => {
    const profiles = studioConfig.socialProfiles;
    expect(profiles.map(profile => profile.id)).toEqual(["youtube", "facebook", "instagram", "x", "tiktok", "reddit", "contra", "n8n"]);
    expect(new Set(profiles.map(profile => profile.href)).size).toBe(profiles.length);
    for (const profile of profiles) {
      expect(new URL(profile.href).protocol, profile.id).toBe("https:");
      expect(profile.handle.length, profile.id).toBeGreaterThan(2);
    }
  });
  it("links the agency website and every MehZ Solution profile", () => {
    const profiles = studioConfig.agency.profiles;
    expect(profiles.map(profile => profile.id)).toEqual(["website", "linkedin", "youtube", "facebook", "instagram", "x", "tiktok", "upwork"]);
    expect(studioConfig.agency.href).toBe(profiles[0].href);
    expect(new Set(profiles.map(profile => profile.href)).size).toBe(profiles.length);
    for (const profile of profiles) expect(new URL(profile.href).protocol, profile.id).toBe("https:");
  });

  it("keeps featured-card highlights consistent with the current release counts", () => {
    for (const [id, counts] of [["voicebridge", ["312", "116"]], ["fleetwright", ["147 of 147"]]] as const) {
      const detail = studioProjects.find(project => project.id === id)?.detail;
      for (const count of counts) {
        expect(detail).toContain(count);
        expect(studioConfig.projectHighlights[id]).toContain(count);
      }
    }
  });
});
