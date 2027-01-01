import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableColumnData, type TableProps } from "../index";

type HeaderCellRenderer = NonNullable<TableProps["renderHeaderCellElement"]>;

afterEach(cleanup);

const data = [{ key: "north", units: 20, depot: "North" }, { key: "south", units: 5, depot: "South" }];
const columns: TableColumnData[] = [
  { title: "Units", dataIndex: "units", width: 120, sortable: { sortDirections: ["ascend", "descend"] } },
  { title: "Depot", dataIndex: "depot" },
];
const renderer: HeaderCellRenderer = ({ props, column }) => column.dataIndex === "units"
  ? <th {...props} data-inventory-heading="" aria-label="Inventory units" />
  : null;

it("forwards the Th ref to a custom native header", () => {
  const ref = createRef<HTMLTableCellElement>();
  const view = render(<table><thead><tr>
    <Table.Th column={columns[0]} ref={ref} renderHeaderCellElement={renderer}>Units</Table.Th>
  </tr></thead></table>);
  expect(ref.current).toBe(view.getByRole("columnheader", { name: "Inventory units" }));
  view.unmount();
  expect(ref.current).toBeNull();
});

it("keeps sort controls, resize handles and data references in customized headers", () => {
  const width = vi.fn();
  const view = render(<Table data={data} columns={columns}
    pagination={false} columnResizable onColumnResize={width} renderHeaderCellElement={renderer} />);
  const heading = view.container.querySelector<HTMLTableCellElement>("th[data-inventory-heading]")!;
  expect(heading.getAttribute("aria-label")).toBe("Inventory units");
  expect(heading.scope).toBe("col");
  fireEvent.keyDown(within(heading).getByRole("button", { name: "Units" }), { key: "Enter" });
  expect(heading.getAttribute("aria-sort")).toBe("ascending");
  expect(view.getAllByRole("cell")[1].textContent).toBe("South");
  expect(view.getAllByRole("cell")[0].getAttribute("headers")).toBe(heading.id);
  vi.spyOn(heading, "getBoundingClientRect").mockReturnValue(DOMRect.fromRect({ width: 120 }));
  fireEvent.keyDown(within(heading).getByRole("separator"), { key: "ArrowRight" });
  expect(width).toHaveBeenLastCalledWith("units", 130);
});
