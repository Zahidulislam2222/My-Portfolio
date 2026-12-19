import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { studioConfig, studioProjects } from "@/config/studio.config";
import { privateName } from "./private-names";
import { documentBasePath, projectEvidence } from "@/config/project-evidence.config";

const publicDir = resolve(__dirname, "../../public");

describe("project evidence", () => {
  it("covers every studio project and nothing else", () => {
    const studioIds = studioProjects.map((p) => p.id).sort();
    expect(Object.keys(projectEvidence).sort()).toEqual(studioIds);
  });

  it("links every project to a real PDF in public/, except the documented exceptions", () => {
    // Groza's older case study also describes consent work outside the verified paid scope.
    // MehZ Solution and this portfolio are my own sites; no public technical document exists for them yet.
    expect(Object.entries(projectEvidence).filter(([, evidence]) => !evidence.document).map(([id]) => id).sort())
      .toEqual(["groza-accessibility", "mehz-solution", "zahidul-portfolio"]);
    for (const [id, evidence] of Object.entries(projectEvidence)) {
      if (!evidence.document) continue;
      const file = resolve(publicDir, `.${documentBasePath}${evidence.document.file}`);
      expect(existsSync(file), `${id}: ${file}`).toBe(true);
      expect(readFileSync(file).subarray(0, 5).toString(), id).toBe("%PDF-");
    }
  });

  it("names the client on every client project", () => {
    for (const [id, evidence] of Object.entries(projectEvidence)) {
      if (evidence.engagement.type === "Client project") {
        expect(evidence.engagement.client, id).toBeTruthy();
      }
    }
  });

  it("keeps the incident-response client anonymous", () => {
    const incident = projectEvidence["wordpress-incident-response"];
    expect(incident.engagement.client).toBe("Name withheld");
    expect(JSON.stringify(incident)).not.toMatch(privateName("incident"));
    const incidentIds = studioProjects
      .filter((p) => projectEvidence[p.id].engagement.client === "Name withheld")
      .map((p) => p.id);
    for (const id of incidentIds) expect(id).not.toMatch(/fine|touch|ftm/i);
  });

  it("keeps my own builds out of client work", () => {
    for (const id of ["everyday-dental-surgery", "chronos", "regenai-shopify", "healthcode-analysis", "kindred-grove"]) {
      expect(projectEvidence[id].engagement.type, id).toBe("Independent build");
      expect(projectEvidence[id].engagement.client, id).toBeUndefined();
    }
  });

  it("keeps Fleetwright scoped to owned workflow destinations", () => {
    expect(projectEvidence.fleetwright.engagement.type).toBe("Independent build");
    expect(projectEvidence.fleetwright.engagement.detail).toMatch(/owner-approved freight and maintenance workflows on owned destinations/);
    expect(projectEvidence.fleetwright.engagement.detail).toMatch(/Arbitrary-site execution.*remain unproven/);
  });

  it("offers a Client work filter listing exactly the client-requested projects", () => {
    expect(studioConfig.labels.filters).toContain(studioConfig.labels.clientFilter);
    const clients = studioProjects
      .filter((p) => projectEvidence[p.id].engagement.type === "Client project")
      .map((p) => p.id)
      .sort();
    expect(clients).toEqual([
      "ftm-law-firm-booking",
      "ftm-seo-automation",
      "ftm-sms-followup",
      "ftm-social-media",
      "groza-accessibility",
      "jwalker-knowledge-assistant",
      "local-business-directory",
      "playwright-cline-integration",
      "wordpress-incident-response",
      "yuktha-wellness",
    ]);
  });
});
