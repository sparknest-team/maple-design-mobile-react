import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableProps } from "../index";

type RowRenderer = NonNullable<TableProps["renderRow"]>;

afterEach(cleanup);

const rows = Array.from({ length: 100 }, (_, index) => ({ key: String(index), label: "Depot " + index, count: index }));
const columns = [{ title: "Depot", dataIndex: "label", slotName: "label" }, { title: "Total", dataIndex: "count" }];

it("customizes data, nested and summary rows while retaining events and selection", () => {
  const base = { ...rows[0], children: [{ ...rows[1], expand: "Open on Tuesdays" }] };
  const renderRow = vi.fn<RowRenderer>(({ record, rowIndex, props }) => <tr {...props} data-depot={record.label} data-position={rowIndex} />);
  const onRowClick = vi.fn();
  const view = render(<Table data={[base]} columns={columns} expandable={{}} defaultExpandedKeys={["0", "1"]}
    rowSelection={{}} pagination={false} summary={() => [{ key: "summary", label: "Inventory", count: 5 }]}
    renderRow={renderRow} onRowClick={onRowClick} />);
  const childCell = view.getByText("Depot 1");
  const child = childCell.closest("tr")!;
  expect(child.getAttribute("data-depot")).toBe("Depot 1");
  expect(child.getAttribute("data-position")).toBe("0");
  expect(renderRow.mock.calls.some(([scope]) => scope.record === base.children[0])).toBe(true);
  expect(view.getByText("Inventory").closest("tr")?.getAttribute("data-depot")).toBe("Inventory");
  expect(view.getByText("Open on Tuesdays").closest("tr")?.hasAttribute("data-depot")).toBe(false);
  fireEvent.click(childCell);
  expect(onRowClick).toHaveBeenLastCalledWith(base.children[0], expect.anything());
  fireEvent.click(within(child).getByRole("checkbox"));
  expect(child.classList.contains("mp-table-tr-checked")).toBe(true);
});

it("preserves a virtual row and its fields when a custom renderer is inserted and removed", () => {
  const renderRow: RowRenderer = ({ props }) => <tr {...props} data-custom-row="" />;
  const draw = (row?: RowRenderer) => <Table data={rows} columns={columns} pagination={false}
    virtualListProps={{ height: 60, estimatedSize: 30, fixedSize: true, buffer: 0 }} renderRow={row}
    cellSlots={{ label: ({ record }) => <input aria-label={String(record.label)} /> }} />;
  const view = render(draw());
  const viewport = view.container.querySelector<HTMLDivElement>(".mp-table-body")!;
  const table = viewport.querySelector("table")!;
  fireEvent.scroll(viewport, { target: { scrollTop: 1500 } });
  const field = view.getByRole("textbox", { name: "Depot 50" }) as HTMLInputElement;
  field.focus();
  fireEvent.change(field, { target: { value: "On hold" } });
  const row = field.closest("tr")!;
  expect(table.getAttribute("aria-rowcount")).toBe("101");
  view.rerender(draw(renderRow));
  expect(row.hasAttribute("data-custom-row")).toBe(true);
  expect(table.querySelector("[aria-rowindex]")).toBeNull();
  expect(table.hasAttribute("aria-rowcount")).toBe(false);
  expect(document.activeElement).toBe(field);
  expect(field.value).toBe("On hold");
  view.rerender(draw());
  expect(row.hasAttribute("data-custom-row")).toBe(false);
  expect(row.getAttribute("aria-rowindex")).toBe("52");
  expect(document.activeElement).toBe(field);
});
