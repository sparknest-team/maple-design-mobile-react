import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Docs from "../App";
import { Message } from "../../src/message";
import { practicePages } from "../doc-routes";
import { standaloneSource } from "../standalone-source";

const rawDemos = import.meta.glob<string>("../practices/**/*.tsx", { query: "?raw", import: "default", eager: true });
const rawGuides = import.meta.glob<string>("../practices/**/guide.*.md", { query: "?raw", import: "default", eager: true });

vi.mock("@sparknest/ui-doc-preview-react", () => ({
  DemoSource: () => null,
  DocsNavigation: ({ label, children }: { label: string; children: React.ReactNode }) => <nav aria-label={label}>{children}</nav>,
  DocsSearch: () => null,
  MobilePreview: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock("../ComponentExamples", () => ({
  componentLinks: [],
  ComponentExamples: () => null,
  ExampleOutline: () => null,
  LocalizedExample: () => null,
  ExampleChapters: () => null,
}));

afterEach(() => {
  Message.clear();
  cleanup();
  sessionStorage.clear();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  vi.restoreAllMocks();
});

it("renders the 11-scenario mobile overview, filters categories, and loads all 11 practice routes", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/");
  render(<Docs />);

  expect(screen.getByRole("heading", { name: "Mobile Business Scenarios & Best Practices" })).toBeTruthy();
  expect(practicePages).toHaveLength(11);

  fireEvent.click(screen.getByRole("button", { name: "Core Base (6)" }));
  expect(screen.getByRole("link", { name: "Mobile Operations Board" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Field Incident Dispatch" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Field Workflows (5)" }));
  expect(screen.getByRole("link", { name: "Field Incident Dispatch" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Mobile Operations Board" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "All Scenarios (11)" }));

  for (const item of practicePages) {
    window.history.replaceState(null, "", `/preview/en-US/${item.route}/`);
    cleanup();
    render(<Docs />);
    expect(document.querySelector(".example-card")).toBeTruthy();
  }
});

it("uses bottom-labelled horizontal 3-step bar on mobile form, restores drafts, and retries weak-network failure", async () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/form/");
  render(<Docs />);

  const stepsRoot = document.querySelector(".mp-steps");
  expect(stepsRoot?.classList.contains("mp-steps-label-vertical")).toBe(true);

  const titleInput = screen.getByRole("textbox", { name: "Project Title" }) as HTMLInputElement;
  fireEvent.change(titleInput, { target: { value: "Nanshan Winter Battery Upgrade" } });
  fireEvent.click(screen.getByRole("button", { name: "Save Draft" }));

  fireEvent.change(titleInput, { target: { value: "" } });
  expect(titleInput.value).toBe("");

  fireEvent.click(screen.getByRole("button", { name: "Restore Draft" }));
  expect((screen.getByRole("textbox", { name: "Project Title" }) as HTMLInputElement).value).toBe(
    "Nanshan Winter Battery Upgrade",
  );

  fireEvent.click(screen.getByRole("button", { name: "Next: Budget & Schedule" }));
  await screen.findByRole("textbox", { name: "Schedule Window" });

  fireEvent.click(screen.getByRole("button", { name: "Next: Review Summary" }));
  expect(screen.getByText("Nanshan Winter Battery Upgrade")).toBeTruthy();

  fireEvent.click(screen.getByRole("checkbox", { name: /Simulate weak-network timeout/ }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm & Submit Proposal" }));
  expect(screen.getByText(/Weak-network request timed out/)).toBeTruthy();

  fireEvent.click(screen.getByRole("checkbox", { name: /Simulate weak-network timeout/ }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm & Submit Proposal" }));

  await waitFor(() => expect(screen.getByText("Mobile Proposal Submitted")).toBeTruthy());
  expect(screen.getByRole("link", { name: "View Receipt Page" }).getAttribute("href")).toContain(
    "/preview/en-US/practices/result/?project=APPLY-2026-309",
  );
});

it("uses vertical 4-stage Steps on mobile detail page and marks all steps finished upon final sign-off", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/zh-CN/practices/detail/");
  render(<Docs />);

  const stepsRoot = document.querySelector(".mp-steps");
  expect(stepsRoot?.classList.contains("mp-steps-vertical")).toBe(true);
  expect(stepsRoot?.classList.contains("mp-steps-label-horizontal")).toBe(true);

  const advanceBtn = screen.getByRole("button", { name: "推进下一流转阶段" });
  fireEvent.click(advanceBtn);
  fireEvent.click(advanceBtn);

  expect(screen.getByText("已签收")).toBeTruthy();
  expect(stepsRoot?.querySelectorAll(".mp-steps-item-finish")).toHaveLength(4);
});

it("compiles standalone sources for all 11 mobile scenarios in both locales without Chinese leak in en-US", async () => {
  for (const practice of practicePages) {
    const zhRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.zh-CN.tsx`];
    const enRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.en-US.tsx`];
    const zhGuide = rawGuides[`../practices/${practice.id}/guide.zh-CN.md`];
    const enGuide = rawGuides[`../practices/${practice.id}/guide.en-US.md`];

    expect(zhGuide?.startsWith("# ")).toBe(true);
    expect(enGuide?.startsWith("# ")).toBe(true);

    const zhCompiled = await standaloneSource(zhRaw, `${practice.demo}.zh-CN.tsx`);
    const enCompiled = await standaloneSource(enRaw, `${practice.demo}.en-US.tsx`);

    expect(zhCompiled).toContain("@maple-design/ui-react");
    expect(enCompiled).toContain("@maple-design/ui-react");
    expect(/[\u4e00-\u9fff]/.test(enCompiled)).toBe(false);
    expect(/[\u4e00-\u9fff]/.test(enGuide)).toBe(false);
  }
});
