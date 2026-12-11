import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Docs from "../App";

vi.mock("@sparknest/ui-doc-preview-react", () => ({
  DemoSource: () => null,
  DocsNavigation: ({ label, children }: { label: string; children: React.ReactNode }) => <nav aria-label={label}>{children}</nav>,
  DocsSearch: () => null,
  MobilePreview: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock("../ComponentExamples", () => ({
  componentLinks: [], ComponentExamples: () => null, ExampleOutline: () => null,
  LocalizedExample: () => null, ExampleChapters: () => null,
}));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  vi.restoreAllMocks();
});

it("restores a project draft, retries submission, and archives and restores it from the list", async () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/");
  render(<Docs />);
  fireEvent.click(screen.getByRole("link", { name: "Multi-step form" }));
  expect(window.location.pathname).toBe("/preview/en-US/practices/form/");
  const app = within(screen.getByRole("region", { name: "Create a project application" }));
  const button = (name: string) => app.getByRole("button", { name });
  const field = (name: string) => app.getByRole("textbox", { name });
  const fill = (name: string, value: string) => fireEvent.change(field(name), { target: { value } });

  fireEvent.click(button("Next: plan and budget"));
  await app.findAllByText("This field is required.");
  fill("Project name", "Harbor renewal");
  fill("Owner", "Alex");
  fireEvent.change(app.getByRole("combobox", { name: "Category" }), { target: { value: "operations" } });
  fireEvent.click(button("Save draft"));
  fireEvent.click(button("Clear current form"));
  expect((field("Project name") as HTMLInputElement).value).toBe("");
  fireEvent.click(button("Restore draft"));
  expect((field("Project name") as HTMLInputElement).value).toBe("Harbor renewal");
  expect((app.getByRole("combobox", { name: "Category" }) as HTMLSelectElement).value).toBe("operations");
  fireEvent.click(button("Next: plan and budget"));
  await app.findByRole("textbox", { name: "Delivery plan" });

  fill("Delivery plan", "Review by Friday");
  fill("Budget", "0");
  fireEvent.click(button("Next: review and submit"));
  await app.findByText("Enter an amount greater than zero with up to two decimal places.");
  fill("Budget", "1800.50");
  fireEvent.change(app.getByLabelText("Start date"), { target: { value: "2026-12-12" } });
  fireEvent.change(app.getByLabelText("Due date"), { target: { value: "2026-12-11" } });
  fireEvent.click(button("Next: review and submit"));
  expect((await app.findByRole("alert")).textContent).toBe("The due date must be on or after the start date.");
  fireEvent.change(app.getByLabelText("Due date"), { target: { value: "2026-12-18" } });
  fireEvent.click(button("Next: review and submit"));
  await app.findByText("Review by Friday");
  fireEvent.click(app.getByRole("checkbox", { name: "Simulate a failed submission" }));
  fireEvent.click(button("Submit application"));
  expect(app.getByRole("alert").textContent).toContain("Simulated submission failure");
  expect(app.getByText("Harbor renewal")).toBeTruthy();
  fireEvent.click(button("Retry submission"));
  await waitFor(() => expect(app.getByText("Project created")).toBeTruthy());
  const [created] = JSON.parse(sessionStorage.getItem("maple-react-projects-en-US") ?? "[]") as [{ id: string; category: string }];
  expect(created).toMatchObject({ category: "operations", startDate: "2026-12-12", dueDate: "2026-12-18" });
  expect(app.getByRole("link", { name: "Open submission result" }).getAttribute("href")).toBe(
    "/preview/en-US/practices/result/?" + new URLSearchParams({ project: created.id }),
  );
  fireEvent.click(button("View project details"));
  expect(app.getByRole("heading", { name: "Project details" })).toBeTruthy();
  expect(app.getByText("1800.50")).toBeTruthy();
  expect(sessionStorage.getItem("maple-react-project-draft-en-US")).toBeNull();

  fireEvent.click(screen.getByRole("link", { name: "Team dashboard" }));
  const dashboard = within(screen.getByRole("region", { name: "Project dashboard" }));
  expect(dashboard.getByRole("heading", { name: "Harbor renewal" })).toBeTruthy();
  fireEvent.change(dashboard.getByRole("combobox", { name: "Scope" }), { target: { value: "operations" } });
  const openApplication = dashboard.getAllByRole("link", { name: "Open project: Harbor renewal" })[0];
  const projectCard = openApplication.closest("[class*='card']");
  expect(projectCard).toBeTruthy();
  fireEvent.click(openApplication);
  const delivery = within(screen.getByRole("region", { name: "Project delivery details" }));
  expect(delivery.getByText("2026-12-18").getAttribute("datetime")).toBe("2026-12-18");
  fireEvent.click(delivery.getByRole("button", { name: "Edit details" }));
  fireEvent.change(delivery.getByLabelText("Due date"), { target: { value: "2026-12-19" } });
  fireEvent.click(delivery.getByRole("button", { name: "Save changes" }));
  expect(delivery.getByText("2026-12-19").getAttribute("datetime")).toBe("2026-12-19");
  fireEvent.click(screen.getByRole("link", { name: "Team dashboard" }));
  expect(screen.getByText("2026-12-19").getAttribute("datetime")).toBe("2026-12-19");

  fireEvent.click(screen.getByRole("link", { name: "Project search list" }));
  expect(window.location.pathname).toBe("/preview/en-US/practices/list/");
  const list = within(screen.getByRole("region", { name: "Project search list" }));
  const listButton = (name: string) => list.getByRole("button", { name });
  expect(list.getByText("1 / 2")).toBeTruthy();
  fireEvent.click(listButton("Next page"));
  expect(list.getByText("2 / 2")).toBeTruthy();
  expect(list.getByText("Harbor renewal")).toBeTruthy();
  fireEvent.click(listButton("Previous page"));
  expect(list.getByText("1 / 2")).toBeTruthy();
  fireEvent.change(list.getByRole("textbox", { name: "Keyword" }), { target: { value: "Harbor" } });
  fireEvent.click(listButton("Search"));
  expect(list.getByText("Harbor renewal")).toBeTruthy();
  expect(list.queryByText("Site maintenance")).toBeNull();

  const selectProject = () => fireEvent.click(list.getByRole("checkbox", { name: "Select project: Harbor renewal" }));
  selectProject();
  fireEvent.click(listButton("Archive selected"));
  expect(list.queryByText("Harbor renewal")).toBeNull();
  const archived = list.getByRole("checkbox", { name: "Show archived projects" });
  fireEvent.click(archived);
  fireEvent.click(listButton("Search"));
  expect(list.getByText("Harbor renewal")).toBeTruthy();
  selectProject();
  fireEvent.click(listButton("Restore selected"));
  expect(list.queryByText("Harbor renewal")).toBeNull();
  fireEvent.click(archived);
  fireEvent.click(listButton("Search"));
  expect(list.getByText("Harbor renewal")).toBeTruthy();

  fireEvent.click(listButton("Edit"));
  const detail = within(list.getByRole("region", { name: "Project details" }));
  fireEvent.change(detail.getByRole("textbox", { name: "Project name" }), { target: { value: "Harbor North" } });
  fireEvent.click(detail.getByRole("button", { name: "Save changes" }));
  fireEvent.click(detail.getByRole("button", { name: "Close details" }));
  expect(list.getByText("Harbor North")).toBeTruthy();
  fireEvent.click(listButton("Mark delivered"));
  fireEvent.change(list.getByRole("combobox", { name: "Status" }), { target: { value: "done" } });
  fireEvent.click(listButton("Search"));
  expect(list.getByText("Harbor North")).toBeTruthy();
});


it("opens a project by ID and keeps saved edits, tasks and activity on the detail page", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/list/");
  render(<Docs />);
  const list = within(screen.getByRole("region", { name: "Project search list" }));
  fireEvent.click(list.getAllByRole("button", { name: "View" })[2]);
  fireEvent.click(list.getByRole("link", { name: "Open full project details" }));
  expect(window.location.pathname).toBe("/preview/en-US/practices/detail/");
  expect(window.location.search).toBe("?project=sample-3");
  const detail = within(screen.getByRole("region", { name: "Project delivery details" }));
  const action = (name: string) => detail.getByRole("button", { name });
  const owner = () => detail.getByRole("textbox", { name: "Owner" });
  expect(detail.getByRole("heading", { name: "Transport register" })).toBeTruthy();

  fireEvent.click(action("Edit details"));
  fireEvent.change(owner(), { target: { value: "New owner" } });
  fireEvent.click(action("Cancel changes"));
  expect(detail.getByText("Nan Zhou")).toBeTruthy();
  expect(detail.queryByText("New owner")).toBeNull();

  fireEvent.click(action("Edit details"));
  fireEvent.change(owner(), { target: { value: " " } });
  fireEvent.click(action("Save changes"));
  expect(detail.getByRole("alert").textContent).toContain("required");
  fireEvent.change(owner(), { target: { value: "New owner" } });
  fireEvent.click(action("Save changes"));
  expect(detail.getByText("New owner")).toBeTruthy();

  const task = detail.getByRole("checkbox", { name: "Review requirements" });
  fireEvent.click(task);
  expect(detail.getByRole("progressbar", { name: "Delivery progress" }).getAttribute("aria-valuenow")).toBe("33");
  fireEvent.change(detail.getByRole("textbox", { name: "Follow-up note" }), { target: { value: "Review on Tuesday" } });
  fireEvent.click(action("Add note"));
  expect(detail.getByText("Review on Tuesday")).toBeTruthy();
  expect(detail.getByText("Completed: Review requirements")).toBeTruthy();

  fireEvent.click(screen.getByRole("link", { name: "Project search list" }));
  const updatedList = within(screen.getByRole("region", { name: "Project search list" }));
  expect(updatedList.getByText("New owner · In progress")).toBeTruthy();
  fireEvent.click(updatedList.getAllByRole("button", { name: "View" })[2]);
  fireEvent.click(updatedList.getByRole("link", { name: "Open full project details" }));
  const reloaded = within(screen.getByRole("region", { name: "Project delivery details" }));
  expect(reloaded.getByText("Review on Tuesday")).toBeTruthy();
  expect(reloaded.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("33");

  fireEvent.click(screen.getByRole("link", { name: "Project search list" }));
  const listWithProgress = within(screen.getByRole("region", { name: "Project search list" }));
  fireEvent.click(listWithProgress.getAllByRole("button", { name: "Mark delivered" })[1]);
  fireEvent.click(listWithProgress.getAllByRole("button", { name: "View" })[2]);
  fireEvent.click(listWithProgress.getByRole("link", { name: "Open full project details" }));
  expect(screen.getByRole("progressbar", { name: "Delivery progress" }).getAttribute("aria-valuenow")).toBe("100");
  fireEvent.click(screen.getByRole("checkbox", { name: "Review requirements" }));
  expect(screen.getByRole("progressbar", { name: "Delivery progress" }).getAttribute("aria-valuenow")).toBe("67");
});


it("filters saved favorites, edits a card and returns from its linked project details", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/");
  render(<Docs />);
  fireEvent.click(screen.getByRole("link", { name: "Project cards" }));
  const cards = () => within(screen.getByRole("region", { name: "Project card workspace" }));
  const favorite = () => cards().getByRole("button", { name: "Favorite: Transport register" });
  const search = () => fireEvent.click(cards().getByRole("button", { name: "Search projects" }));
  const showFavorites = () => fireEvent.click(cards().getByRole("checkbox", { name: "Favorites only" }));

  fireEvent.click(favorite());
  expect(favorite().getAttribute("aria-pressed")).toBe("true");
  showFavorites();
  search();
  expect(cards().getByRole("heading", { name: "Transport register" })).toBeTruthy();
  expect(cards().queryByRole("heading", { name: "Site maintenance" })).toBeNull();

  fireEvent.click(cards().getByRole("button", { name: "Edit details" }));
  const form = within(cards().getByRole("form", { name: "Edit details" }));
  fireEvent.change(form.getByRole("textbox", { name: "Owner" }), { target: { value: "Mei Yuan" } });
  fireEvent.change(form.getByRole("textbox", { name: "Budget" }), { target: { value: "1860" } });
  fireEvent.click(form.getByRole("button", { name: "Save changes" }));
  expect(cards().getByText("Mei Yuan")).toBeTruthy();
  expect(cards().getByText("Budget 1860")).toBeTruthy();

  fireEvent.click(cards().getByRole("link", { name: "Open project" }));
  expect(window.location.pathname).toBe("/preview/en-US/practices/detail/");
  expect(window.location.search).toBe("?project=sample-3");
  const detail = within(screen.getByRole("region", { name: "Project delivery details" }));
  expect(detail.getByText("Mei Yuan")).toBeTruthy();
  fireEvent.click(detail.getByRole("checkbox", { name: "Review requirements" }));

  fireEvent.click(screen.getByRole("link", { name: "Project cards" }));
  expect(favorite().getAttribute("aria-pressed")).toBe("true");
  expect(cards().getByRole("progressbar", { name: "Delivery progress: Transport register" }).getAttribute("aria-valuenow")).toBe("33");
  showFavorites();
  search();
  fireEvent.click(favorite());
  expect(cards().getByText("No projects match the current filters.")).toBeTruthy();
  fireEvent.click(cards().getByRole("button", { name: "Clear filters" }));
  expect(cards().getByRole("heading", { name: "Site maintenance" })).toBeTruthy();
});

it("quick creates a project from cards without losing it when opening the list", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/card/");
  render(<Docs />);
  const cards = within(screen.getByRole("region", { name: "Project card workspace" }));
  fireEvent.click(cards.getByRole("button", { name: "Quick create" }));
  const form = within(cards.getByRole("form", { name: "Quick create" }));
  for (const [name, value] of [["Project name", "Equipment register"], ["Owner", "Sam"], ["Delivery plan", "Review assets"], ["Budget", "125"]]) {
    fireEvent.change(form.getByRole("textbox", { name }), { target: { value } });
  }
  fireEvent.click(form.getByRole("button", { name: "Save changes" }));
  expect(cards.getByRole("heading", { name: "Equipment register" })).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "Project search list" }));
  const list = within(screen.getByRole("region", { name: "Project search list" }));
  fireEvent.click(list.getByRole("button", { name: "Next page" }));
  expect(list.getByText("Equipment register")).toBeTruthy();
});

it("recovers from a service error and routes to the requested project or a new application", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/result/?state=500&project=saved-project");
  sessionStorage.setItem("maple-react-projects-en-US", JSON.stringify([
    { id: "saved-project", name: "Harbor renewal", owner: "Alex", plan: "Inspect harbor", budget: "200", status: "active", archived: false },
    { id: "other-project", name: "Warehouse audit", owner: "Dana", plan: "Check stock", budget: "300", status: "active", archived: false },
  ]));
  render(<Docs />);
  const projectResult = within(screen.getByRole("region", { name: "Project result" }));
  const picker = projectResult.getByRole("combobox", { name: "Result to preview" });
  expect(projectResult.getByText("Could not save")).toBeTruthy();
  fireEvent.click(projectResult.getByRole("button", { name: "Retry" }));
  expect(projectResult.getByRole("status").textContent).toBe("Retry 1 succeeded.");
  expect(projectResult.getByText("Harbor renewal")).toBeTruthy();
  expect(projectResult.queryByText("Warehouse audit")).toBeNull();
  fireEvent.change(picker, { target: { value: "403" } });
  expect(projectResult.getByText("Access restricted")).toBeTruthy();
  fireEvent.change(picker, { target: { value: "404" } });
  expect(projectResult.getByText("Project not found", { selector: "div" })).toBeTruthy();
  fireEvent.change(picker, { target: { value: "empty" } });
  expect(projectResult.getByText("No projects yet")).toBeTruthy();
  expect(projectResult.getByRole("link", { name: "New project request" }).getAttribute("href")).toBe("/preview/en-US/practices/form/");
  fireEvent.change(picker, { target: { value: "success" } });
  fireEvent.click(projectResult.getByRole("link", { name: "Open project" }));
  expect(window.location.search).toBe("?project=saved-project");
  expect(screen.getByText("Inspect harbor")).toBeTruthy();
});

it("keeps an unknown project ID in the missing state and lets users start a new request", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/result/?project=unknown");
  render(<Docs />);
  const projectResult = within(screen.getByRole("region", { name: "Project result" }));
  const picker = projectResult.getByRole("combobox", { name: "Result to preview" }) as HTMLSelectElement;
  expect(picker.value).toBe("404");
  expect(projectResult.queryByRole("link", { name: "Open project" })).toBeNull();
  fireEvent.change(picker, { target: { value: "500" } });
  fireEvent.click(projectResult.getByRole("button", { name: "Retry" }));
  expect(picker.value).toBe("404");
  expect(projectResult.getByRole("status").textContent).toContain("could not be found");
  fireEvent.change(picker, { target: { value: "empty" } });
  fireEvent.click(projectResult.getByRole("link", { name: "New project request" }));
  expect(screen.getByRole("region", { name: "Create a project application" })).toBeTruthy();
});

it("opens a built-in project result before any session records are saved", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/result/?project=sample-3");
  render(<Docs />);
  const projectResult = within(screen.getByRole("region", { name: "Project result" }));
  expect(projectResult.getByText("Transport register")).toBeTruthy();
  expect(projectResult.getByRole("link", { name: "Open project" }).getAttribute("href")).toContain("project=sample-3");
});

it("delivers a filtered project and shows the updated progress and activity in details", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/dashboard/");
  render(<Docs />);
  const view = within(screen.getByRole("region", { name: "Project dashboard" }));
  const scope = view.getByRole("combobox", { name: "Scope" });
  fireEvent.change(scope, { target: { value: "engineering" } });
  expect(view.queryByRole("heading", { name: "Transport register" })).toBeNull();
  const metric = (label: string) => view.getByText(label).parentElement?.textContent;
  expect(metric("Completion rate")).toBe("Completion rate0%");
  expect(metric("Budget (CNY)")).toBe("Budget (CNY)1,200.00");
  fireEvent.click(view.getByRole("button", { name: "Mark delivered: Site maintenance" }));
  expect(metric("Completion rate")).toBe("Completion rate100%");
  expect(view.getByText("Site maintenance · Project delivered")).toBeTruthy();
  expect(view.getByText("All projects in this scope have been delivered.")).toBeTruthy();
  fireEvent.change(scope, { target: { value: "operations" } });
  expect(view.queryByText("Site maintenance · Project delivered")).toBeNull();
  fireEvent.change(scope, { target: { value: "engineering" } });
  fireEvent.click(view.getByRole("link", { name: "Open project: Site maintenance" }));
  expect(window.location.search).toBe("?project=sample-1");
  expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  expect(screen.getByText("Project delivered")).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "Team dashboard" }));
  expect(screen.getByText("Site maintenance · Project delivered")).toBeTruthy();
});

it("preserves unrelated storage and requires confirmation before resetting the project workspace", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/dashboard/");
  const keys = ["maple-react-projects-en-US", "maple-react-project-draft-en-US", "maple-react-project-favorites-en-US"];
  for (const key of keys) sessionStorage.setItem(key, "[]");
  sessionStorage.setItem("some-other-demo", "keep this");
  render(<Docs />);
  const view = within(screen.getByRole("region", { name: "Project dashboard" }));
  fireEvent.click(view.getByRole("button", { name: "Reset workspace" }));
  fireEvent.click(view.getByRole("button", { name: "Cancel" }));
  for (const key of keys) expect(sessionStorage.getItem(key)).toBe("[]");
  fireEvent.click(view.getByRole("button", { name: "Reset workspace" }));
  fireEvent.click(view.getByRole("button", { name: "Confirm workspace reset" }));
  for (const key of keys) expect(sessionStorage.getItem(key)).toBeNull();
  expect(sessionStorage.getItem("some-other-demo")).toBe("keep this");
  expect(view.getByRole("status").textContent).toBe("The sample workspace was reset.");
});
