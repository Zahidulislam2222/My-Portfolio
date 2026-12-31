import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { studioProjects } from "@/config/studio.config";
import { privateName } from "./private-names";
import { documentBasePath, projectEvidence } from "@/config/project-evidence.config";

const publicDir = resolve(__dirname, "../../public");
const ofType = (type: string) =>
  Object.entries(projectEvidence).filter(([, evidence]) => evidence.engagement.type === type).map(([id]) => id).sort();

describe("project evidence", () => {
  it("covers every studio project and nothing else", () => {
    const studioIds = studioProjects.map((p) => p.id).sort();
    expect(Object.keys(projectEvidence).sort()).toEqual(studioIds);
  });

  it("links every project to a real PDF in public/, except the documented exceptions", () => {
    expect(Object.entries(projectEvidence).filter(([, evidence]) => !evidence.document).map(([id]) => id).sort()).toEqual([
      "groza-accessibility", // its older case study also describes work outside the paid scope
      "mehz-solution", // my own sites have no public technical document
      "personal-ai-agent", // its document opens with a part that is switched off
      "playwright-cline-integration", // its document still speaks of a client's acceptance
      "two-rooms", // the public repository is the document
      "zahidul-portfolio",
    ]);
    for (const [id, evidence] of Object.entries(projectEvidence)) {
      if (!evidence.document) continue;
      const file = resolve(publicDir, `.${documentBasePath}${evidence.document.file}`);
      expect(existsSync(file), `${id}: ${file}`).toBe(true);
      expect(readFileSync(file).subarray(0, 5).toString(), id).toBe("%PDF-");
    }
  });

  // scripts/make_case_pdfs.py writes the same number into each PDF that it prints from the page texts.
  it("prints a case study again when a text of its page changes", () => {
    const printed = studioProjects.filter(({ id }) => projectEvidence[id].document?.label === "Case study (PDF)");
    expect(printed.map(({ id }) => id).sort()).toEqual(["ftm-seo-automation", "ftm-sms-followup", "jwalker-knowledge-assistant", "yuktha-wellness"]);
    for (const project of printed) {
      const { engagement, challenges, document } = projectEvidence[project.id];
      const texts = [
        project.name, project.domain, project.summary, project.proof, project.problem, project.detail, project.why ?? "", project.limit ?? "",
        engagement.type, engagement.client ?? "", engagement.detail,
        ...challenges.flatMap(({ problem, fix, result }) => [problem, fix, result]),
      ];
      const number = createHash("sha256").update(texts.join("\n")).digest("hex").slice(0, 16);
      const pdf = readFileSync(resolve(publicDir, `.${documentBasePath}${document!.file}`), "latin1");
      expect(pdf.includes(`texts ${number}`), `${project.id}: run scripts/make_case_pdfs.py`).toBe(true);
    }
  });

  it("names the client on client projects only", () => {
    for (const [id, evidence] of Object.entries(projectEvidence))
      expect(Boolean(evidence.engagement.client), id).toBe(evidence.engagement.type === "Client project");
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

  it("counts as client work only what a client hired and paid for", () => {
    expect(ofType("Client project")).toEqual([
      "ftm-law-firm-booking",
      "ftm-seo-automation",
      "ftm-sms-followup",
      "ftm-social-media",
      "groza-accessibility",
      "jwalker-knowledge-assistant",
      "local-business-directory",
      "wordpress-incident-response",
      "yuktha-wellness",
    ]);
    expect(ofType("My product")).toEqual(["replylatch", "voicebridge"]);
  });

  it("keeps Fleetwright scoped to websites I own", () => {
    const project = studioProjects.find((p) => p.id === "fleetwright");
    expect(projectEvidence.fleetwright.engagement.type).toBe("Independent build");
    expect(project?.limit).toContain("only on websites I own");
  });
});
