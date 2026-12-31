import { beforeAll, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import EngineeringStudio from "@/components/studio/EngineeringStudio";
import { orderedProjects, projectGroups, studioConfig, studioProjects, type StudioProject } from "@/config/studio.config";
import { documentBasePath, projectEvidence } from "@/config/project-evidence.config";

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
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  HTMLMediaElement.prototype.pause = () => {};
});

const openProject = (name: string) => {
  fireEvent.click(screen.getByRole("link", { name }));
  return screen.getByRole("dialog", { hidden: true });
};

const cardLinks = () => [...document.querySelectorAll("#projects .studio-project-grid .studio-project-open h3 a")];
const hrefs = (links: Element[]) => links.map((link) => link.getAttribute("href"));
const paths = (projects: readonly StudioProject[]) => projects.map((project) => `/work/${project.id}`);
const openIndex = () =>
  fireEvent.click(screen.getByRole("button", { name: `${studioConfig.labels.allProjects} (${orderedProjects.length})` }));

describe("project dialog", () => {
  it("opens with the front group, our two products first, and lights up the first five", () => {
    render(<EngineeringStudio />);
    expect(hrefs(cardLinks())).toEqual(paths(projectGroups[0].projects));
    const cards = [...document.querySelectorAll("#projects .studio-project-grid .studio-project-card")];
    const names = cards.map((card) => card.querySelector("h3")?.textContent);
    expect(names.slice(0, 2)).toEqual(["ReplyLatch", "VoiceBridge"]);
    cards.forEach((card, i) => {
      const glows = studioConfig.spotlight.glow.includes(projectGroups[0].projects[i].id);
      expect(card.classList.contains("is-spotlight"), names[i]!).toBe(glows);
      expect(within(card as HTMLElement).queryAllByText(studioConfig.labels.spotlightLabel), names[i]!).toHaveLength(glows ? 1 : 0);
    });
  });

  it("shows each card's kind, client, result and state", () => {
    render(<EngineeringStudio />);
    for (const [i, project] of projectGroups[0].projects.entries()) {
      const card = cardLinks()[i].closest(".studio-project-card")!;
      expect(cardLinks()[i]).toHaveAccessibleName(project.name);
      const { type, client } = projectEvidence[project.id].engagement;
      expect(card.querySelector(".studio-project-meta span:last-child")?.textContent, project.id).toBe(type);
      expect(card.querySelector(".studio-project-evidence p")?.textContent, project.id).toBe(project.proof);
      expect(card.querySelector(".studio-project-evidence strong")?.textContent, project.id).toBe(project.status);
      expect(card.querySelector(".studio-project-client")?.textContent ?? "", project.id).toBe(client ? `${studioConfig.labels.clientLabel}${client}` : "");
    }
  });

  it("keeps the published order in the full index", () => {
    render(<EngineeringStudio />);
    openIndex();
    expect(hrefs([...document.querySelectorAll("#studio-project-index a")])).toEqual(paths(orderedProjects));
  });

  it("keeps the glow on a spotlight project's dialog only", () => {
    render(<EngineeringStudio />);
    expect(openProject("VoiceBridge")).toHaveClass("is-spotlight");
    fireEvent.click(screen.getByRole("button", { name: studioConfig.labels.closeProject, hidden: true }));
    expect(openProject("Solvane")).not.toHaveClass("is-spotlight");
  });

  it("identifies client artwork honestly and preserves details when an image fails", () => {
    render(<EngineeringStudio />);
    const dialog = openProject("Paid booking for a law firm");
    const image = within(dialog).getByRole("img", { name: /^Illustration of /, hidden: true });
    expect(image.closest(".studio-project-artwork")).toBeTruthy();
    expect(dialog.querySelector(".studio-browser-bar")).toBeNull();
    expect(within(dialog).getByText(studioConfig.labels.imageLabels.illustration)).toBeInTheDocument();
    fireEvent.error(image);
    expect(within(dialog).getByText(studioConfig.labels.imageUnavailable)).toBeInTheDocument();
    expect(within(dialog).getByText(/Fine Touch Marketing/)).toBeInTheDocument();
  });

  it("shows real pictures without an illustration label, websites in a browser frame", () => {
    render(<EngineeringStudio />);
    const product = openProject("VoiceBridge");
    expect(product.querySelector(".studio-dialog-media .studio-project-artwork img")).toBeTruthy();
    expect(product.querySelector(".studio-image-kind-label")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: studioConfig.labels.closeProject, hidden: true }));
    openIndex();
    fireEvent.click(document.querySelector('#studio-project-index a[href="/work/chronos"]')!);
    const website = screen.getByRole("dialog", { hidden: true });
    expect(website.querySelector(".studio-project-capture .studio-browser-bar")).toBeTruthy();
    expect(website.querySelector(".studio-image-kind-label")).toBeNull();
  });

  it("puts the product page first and offers a look and the shop beside it", () => {
    render(<EngineeringStudio />);
    const dialog = openProject("ReplyLatch");
    const { productLabel, liveLabels, shopLabel } = studioConfig.labels;
    const links = [...dialog.querySelectorAll(".studio-dialog-top-links a")];
    expect(links.map((link) => link.querySelector(".studio-link-label span")?.textContent)).toEqual([productLabel, liveLabels["My product"], shopLabel]);
    expect(hrefs(links)).toEqual(["https://mehzsolution.com/software/replylatch/", "https://replylatch.mehzsolution.com/", "https://zahidul2.gumroad.com/l/replylatch"]);
    expect(links.map((link) => link.classList.contains("primary"))).toEqual([true, false, false]);
    for (const link of links) expect(link).toHaveAttribute("target", "_blank");
  });

  it("tells problem, solution, result, cases and limit in that order, then the PDF", () => {
    render(<EngineeringStudio />);
    const project = studioProjects.find(({ id }) => id === "local-business-directory")!;
    const evidence = projectEvidence[project.id];
    const dialog = openProject(project.name);
    const text = dialog.textContent!;
    const steps = [project.proof, project.status, evidence.engagement.detail, project.problem.split("\n\n")[0], project.detail.split("\n\n")[0],
      evidence.challenges[0].problem, project.limit!, evidence.document!.label, project.evidence];
    const places = steps.map((step) => text.indexOf(step));
    expect(places.every((place) => place >= 0), JSON.stringify(places)).toBe(true);
    expect([...places].sort((a, b) => a - b)).toEqual(places);
    expect(dialog.querySelectorAll(".studio-dialog-challenges li")).toHaveLength(evidence.challenges.length);
    const first = dialog.querySelector(".studio-ba-case");
    expect(first?.querySelector(".studio-ba-panel.before")?.textContent).toContain(evidence.challenges[0].problem);
    expect(first?.querySelector(".studio-ba-panel.after")?.textContent).toContain(evidence.challenges[0].result);
    expect(first?.querySelector(".studio-ba-fix")?.textContent).toContain(evidence.challenges[0].fix);
    const pdf = within(dialog).getByRole("link", { name: evidence.document!.label, hidden: true });
    expect(pdf).toHaveAttribute("href", `${documentBasePath}${evidence.document!.file}`);
  });

  it("leads from the footer to the studio, its software and the page for agencies", () => {
    render(<EngineeringStudio />);
    const list = screen.getByRole("list", { name: studioConfig.labels.agencyLabel });
    const links = within(list).getAllByRole("link");
    expect(hrefs(links)).toEqual(studioConfig.agency.links.map((link) => link.href));
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  it("filters by kind of project and keeps smaller builds in the full list", () => {
    render(<EngineeringStudio />);
    const [selected, products, clients, builds] = studioConfig.labels.filters;
    const show = (name: string) => {
      fireEvent.click(screen.getByRole("button", { name }));
      expect(screen.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
      return hrefs(cardLinks());
    };
    const ofType = (type: string, projects = orderedProjects) =>
      paths(projects.filter((project) => projectEvidence[project.id].engagement.type === type));
    expect(show(products)).toEqual(["/work/replylatch", "/work/voicebridge"]);
    expect(show(clients)).toEqual(ofType("Client project"));
    expect(show(clients)).toHaveLength(9);
    const larger = projectGroups.slice(0, 2).flatMap((group) => group.projects);
    expect(show(builds)).toEqual(ofType("Independent build", larger));
    expect(show(selected)).toEqual(paths(projectGroups[0].projects));
    expect(document.querySelector(".studio-result-count")?.textContent).toContain("09");
    // Nine cards leave a free place, which leads to the Work page; an even number leaves none.
    expect(document.querySelector(".studio-project-more a")).toHaveAttribute("href", "/work");
    show(products);
    expect(document.querySelector(".studio-project-more")).toBeNull();
  });

  it("opens the dialog on a plain click but leaves modified clicks to the browser", () => {
    render(<EngineeringStudio />);
    const card = screen.getByRole("link", { name: "VoiceBridge" });
    const modified = new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true });
    let leftToBrowser = false;
    // Record the app's decision, then stop jsdom, which cannot open a new tab.
    const record = (event: Event) => {
      leftToBrowser = !event.defaultPrevented;
      event.preventDefault();
    };
    window.addEventListener("click", record);
    card.dispatchEvent(modified);
    window.removeEventListener("click", record);
    expect(leftToBrowser).toBe(true);
    expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open");
    const dialog = openProject("VoiceBridge");
    expect(dialog).toHaveAttribute("open");
    expect(within(dialog).getByRole("link", { name: studioConfig.labels.fullCaseStudy, hidden: true }))
      .toHaveAttribute("href", "/work/voicebridge");
  });
});
