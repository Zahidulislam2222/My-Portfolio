import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { privateName } from "./private-names";
import { portfolioConfig } from "@/config/portfolio.config";
import { studioProjects, projectResources } from "@/config/studio.config";
import { projectEvidence } from "@/config/project-evidence.config";

const root = resolve(__dirname, "../..");
const read = (name: string) => readFileSync(resolve(root, name), "utf8");

describe("project synchronization contract", () => {
  it("keeps project IDs, links and the selected-project counter consistent", () => {
    expect(new Set(studioProjects.map(p => p.id)).size).toBe(studioProjects.length);
    expect(portfolioConfig.projects.map(p => p.id)).toEqual(studioProjects.map(p => p.id));
    expect(portfolioConfig.stats).toEqual([{ label: "Selected Projects", value: studioProjects.length }]);
    for (const { id, title, pdfUrl } of portfolioConfig.projects) {
      expect(title, id).toBe(studioProjects.find(p => p.id === id)?.name);
      const document = projectEvidence[id].document;
      expect(pdfUrl, id).toBe(document ? `/docs/${document.file}` : undefined);
    }
  });

  it("retains the verified links found by the complete resource audit", () => {
    expect(projectResources("yuktha-wellness").liveUrl).toBe("https://yuktha.com/");
    expect(projectResources("vitalprobe").links).toContainEqual({label: "Source code", url: "https://github.com/Zahidulislam2222/vitalprobe"});
    expect(projectResources("secure-hybrid-ai-hub").links).toContainEqual({label: "Source code", url: "https://github.com/Zahidulislam2222/secure-hybrid-hub"});
    expect(projectResources("mediconnect-v3").links.map(link => link.url)).toContain("https://github.com/Zahidulislam2222/mediconnect-rag");
    expect(projectResources("two-rooms").links).toContainEqual({label: "Source code", url: "https://github.com/Zahidulislam2222/two-room-ai"});
  });

  it("never names the law firm or the directory's client", () => {
    for (const [id, key] of [["ftm-law-firm-booking", "lawFirm"], ["local-business-directory", "directory"]]) {
      const project = studioProjects.find(item => item.id === id);
      expect(project?.imageKind, id).toBe("illustration");
      expect(projectResources(id), id).toEqual({ productUrl: undefined, shopUrl: undefined, liveUrl: undefined, links: [] });
      expect(JSON.stringify([project, projectEvidence[id]]), id).not.toMatch(privateName(key));
    }
    expect(projectEvidence["local-business-directory"].engagement.client).toBe("Name withheld");
  });

  it("points every MehZ Solution link at its own domain", () => {
    expect(portfolioConfig.agency.website).toBe("https://mehzsolution.com/");
    expect(projectResources("mehz-solution").liveUrl).toBe("https://mehzsolution.com/");
    for (const name of ["src/config/studio.config.ts", "src/config/portfolio.config.ts", "src/config/seo.config.ts", "src/config/project-evidence.config.ts"])
      expect(read(name), name).not.toContain("mehzsolution.zahidul-islam.com");
  });

  it("keeps private configuration outside public runtime modules", () => {
    const sources = ["scripts/project_sync.py", "scripts/project_sync_settings.py", "scripts/project_sync_google.py"].map(read);
    const implementation = sources.join("\n");
    expect(implementation).not.toMatch(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|[A-Z]:\\Users\\|sk-[a-zA-Z0-9_-]{24,}/);
    expect(sources[0]).not.toMatch(/https?:\/\/|process\.env|os\.environ|\btimeout\s*=\s*\d+/);
    const variables = [...sources[1].matchAll(/os\.environ\.get\("([A-Z_]+)"/g)].map(match => match[1]);
    expect(variables.length).toBeGreaterThan(0);
    for (const variable of variables) expect(read(".env.example")).toContain(`${variable}=`);
    for (const name of ["src/config/studio.config.ts", "src/config/portfolio.config.ts", "src/config/project-evidence.config.ts"])
      expect(read(name)).not.toMatch(/PROJECT_SYNC_|python_token|service_account\.json/);
    const config = JSON.parse(read("scripts/project-sync.settings.json"));
    for (const field of ["registry", "state", "backups"]) expect(config[field]).toMatch(/^memory\//);
  });
});
