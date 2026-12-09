import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

import CplPage from "@/pages/Courses/Cpl";
import CplFeesPage from "@/pages/Courses/CplFees";
import UnconfirmedOfferPage from "@/pages/UnconfirmedOfferPage";
import { buildGraph, PAGE_FAQS } from "@/lib/schema";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("CPL course page", () => {
  it.each([
    ["/courses/cpl", ["Home", "CPL Training"]],
    ["/courses/atpl", ["Home", "ATPL Training"]],
    ["/courses/cpl/fees", ["Home", "CPL Training", "Fees"]],
  ])("omits the nonexistent courses parent and numbers the %s breadcrumbs", (path, names) => {
    const graph = buildGraph(path);
    const nodes = graph?.["@graph"] as Array<Record<string, unknown>>;
    const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
    const items = breadcrumb?.itemListElement as Array<{ name: string; item: string; position: number }>;

    expect(items.map((item) => item.name)).toEqual(names);
    expect(items.map((item) => item.position)).toEqual(names.map((_, index) => index + 1));
    expect(items.map((item) => item.item)).not.toContain("https://www.flystar.co.in/courses");
  });

  it("matches the visible CPL fees breadcrumb to its structured trail", () => {
    render(<MemoryRouter><CplFeesPage /></MemoryRouter>);
    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByRole("link", { name: "CPL Training" })).toHaveAttribute("href", "/courses/cpl");
    expect(within(breadcrumb).getByText("Fees")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Pilot course fees in India: what you pay for and who sets it" }))
      .toHaveAttribute("tabindex", "0");
  });

  it.each([
    ["/courses/airline-preparation", "Airline Pilot Interview Preparation: A Practical Guide"],
    ["/courses/cabin-crew", "Cabin Crew Careers: Candidate Research and Preparation"],
    ["/courses/ground-staff", "Airport Ground-Staff Careers: Role and Vacancy Guide"],
    ["/courses/Air-india-pilot-interview", "Air India Pilot Interview Preparation: Candidate Guide"],
  ])("matches the visible and structured breadcrumbs for %s", (path, label) => {
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
    render(<MemoryRouter initialEntries={[path]}><UnconfirmedOfferPage offerName="Aviation guide" /></MemoryRouter>);
    const navigation = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(navigation).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(navigation).getByText(label)).toBeInTheDocument();

    const nodes = buildGraph(path)?.["@graph"] as Array<Record<string, unknown>>;
    const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
    expect(breadcrumb?.itemListElement).toEqual([
      expect.objectContaining({ name: "Home", item: "https://www.flystar.co.in/", position: 1 }),
      expect.objectContaining({ name: "Aviation information guides", item: "https://www.flystar.co.in/sitemap", position: 2 }),
      expect.objectContaining({ name: label, item: `https://www.flystar.co.in${path}`, position: 3 }),
    ]);
  });

  it("keeps the Course schema without FAQPage markup", () => {
    const graph = buildGraph("/courses/cpl");
    const nodes = graph?.["@graph"] as Array<Record<string, unknown>> | undefined;
    const course = nodes?.find((node) => node["@type"] === "Course");

    expect(course).toBeDefined();
    expect(course).not.toHaveProperty("hasCourseInstance");
    expect(nodes?.some((node) => node["@type"] === "FAQPage")).toBe(false);
  });

  it("does not publish an unverified CPL paper list and links to current exam guidance", () => {
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });

    const { container } = render(
      <MemoryRouter>
        <CplPage />
      </MemoryRouter>,
    );
    const section = screen.getByRole("heading", { name: "DGCA CPL Ground Training Subjects" }).closest("section");

    if (!section) throw new Error("CPL subject section was not rendered");

    expect(within(section).getAllByRole("row")).toHaveLength(4);
    expect(within(section).getByText("Current DGCA subject list")).toBeInTheDocument();
    expect(within(section).queryByText("Technical Specific")).not.toBeInTheDocument();
    expect(within(section).getByText(/does not reproduce an independently verified subject list/i)).toBeInTheDocument();
    expect(container.querySelector('a[href="/blog/dgca-exam-subjects-by-licence"]')).not.toBeNull();
    expect(container.querySelector('a[href="/blog/rtr-a-exam-dgca-takeover-2026"]')).not.toBeNull();
    expect(screen.getByRole("link", { name: "Read about the CPL pathway and flying-training stage" }))
      .toHaveAttribute("href", "/pilot-training/cpl");
  });

  it("does not describe RTR(A) as a WPC-administered CPL theory paper", () => {
    const faqs = PAGE_FAQS["/courses/cpl"];
    const subjectsAnswer = faqs.find((faq) => faq.q === "What subjects are covered in CPL ground classes?")?.a;
    const rtrAnswer = faqs.find((faq) => faq.q === "What is RTR(A) and why is it required?")?.a;

    expect(subjectsAnswer).toContain("current CPL examination subject list and paper structure");
    expect(rtrAnswer).toContain("current official rules and notices");
    expect(subjectsAnswer).not.toContain("WPC Wing");
    expect(rtrAnswer).not.toContain("WPC Wing");
    expect(rtrAnswer).not.toContain("changed under the 2025 rules");
  });
});

describe("Airline Preparation page", () => {
  it("avoids promising hiring outcomes or unverified simulator access", () => {
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });

    const { container } = render(
      <MemoryRouter initialEntries={["/courses/airline-preparation"]}>
        <UnconfirmedOfferPage offerName="Airline interview preparation" />
      </MemoryRouter>,
    );
    const pageText = container.textContent ?? "";
    expect(screen.getByRole("heading", { name: "Airline Pilot Interview Preparation: A Practical Guide", level: 1 }))
      .toBeInTheDocument();
    expect(pageText).toMatch(/does not imply an airline affiliation/i);
    expect(pageText).not.toMatch(/guaranteed selection|guaranteed employment/i);
    expect(pageText).not.toMatch(/we provide airline interview coaching/i);
  });
});
