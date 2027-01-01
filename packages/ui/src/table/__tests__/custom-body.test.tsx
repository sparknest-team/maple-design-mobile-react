import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableProps } from "../index";

type BodyRenderer = NonNullable<TableProps["renderBody"]>;

const rows = Array.from({ length: 100 }, (_, index) => ({ key: String(index), name: "Depot " + index }));
const columns = [{ title: "Location", children: [{ title: "Depot", dataIndex: "name" }] }];
const renderBody: BodyRenderer = props => <tbody {...props} className="depot-rows" />;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("customizes the body of native tables and retains the empty state", () => {
  const draw = (data: typeof rows) => <Table data={data} columns={columns} pagination={false}
    renderBody={renderBody} empty="No depots" />;
  const view = render(draw(rows.slice(0, 1)));
  expect(view.getByText("Depot 0").closest("tbody")?.className).toBe("depot-rows");
  view.rerender(draw([]));
  expect(view.getByText("No depots").closest("tbody")?.className).toBe("depot-rows");
});

it("measures a custom virtual body and preserves headers while omitting automatic row positions", () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const height = this.tagName !== "TBODY" ? 0 : this.dataset.virtualIndex === "0" ? 90 : 30;
    return DOMRect.fromRect({ height });
  });
  const draw = (body?: BodyRenderer) => <Table data={rows} columns={columns} pagination={false}
    virtualListProps={{ height: 60, estimatedSize: 30, buffer: 0 }} renderBody={body} />;
  const view = render(draw(renderBody));
  const viewport = view.container.querySelector<HTMLDivElement>(".mp-table-body")!;
  const table = viewport.querySelector("table")!;
  expect(table.hasAttribute("aria-rowcount")).toBe(false);
  expect(table.querySelector("thead tr")?.hasAttribute("aria-rowindex")).toBe(false);
  expect(table.querySelector("tbody.depot-rows[data-virtual-index='0']")).toBeTruthy();
  fireEvent.scroll(viewport, { target: { scrollTop: 90 } });
  const first = table.querySelector("tbody.depot-rows tr")!;
  expect(within(first as HTMLElement).getByText("Depot 1")).toBeTruthy();
  expect(first.hasAttribute("aria-rowindex")).toBe(false);
  const cell = first.querySelector("td")!;
  const headers = cell.headers.split(" ").map(id => document.getElementById(id));
  expect(headers.map(header => header?.textContent)).toEqual(["Location", "Depot"]);
  expect(headers.every(header => table.contains(header))).toBe(true);
  expect(table.querySelector<HTMLTableCellElement>("tbody[aria-hidden] td")?.style.height).toBe("90px");
  view.rerender(draw());
  expect(table.querySelector("tbody.depot-rows")).toBeNull();
  expect(table.getAttribute("aria-rowcount")).toBe("102");
  expect(table.querySelector("thead tr")?.getAttribute("aria-rowindex")).toBe("1");
  expect(table.querySelector("tbody[data-virtual-index='1'] tr")?.getAttribute("aria-rowindex")).toBe("4");
});
