import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableProps } from "../index";

type CellElementRenderer = NonNullable<TableProps["renderCellElement"]>;

afterEach(cleanup);

const rows = [
  { key: "a", depot: "North", units: 20 },
  { key: "b", depot: "South", units: 10 },
];
const columns = [
  { title: "Inventory", children: [
    { title: "Depot", dataIndex: "depot" },
    { title: "Units", dataIndex: "units" },
  ] },
];
const renderCellElement: CellElementRenderer = ({ record, column, props }) => (
  <td {...props} data-custom-cell={record.key + ":" + column.dataIndex} />
);

it("retains merged cells, content renderers, operation cells, summary cells and native events", () => {
  const click = vi.fn();
  const view = render(<Table columns={columns} data={rows} pagination={false} rowSelection={{}}
    spanMethod={({ rowIndex, columnIndex }) => rowIndex === 0 && columnIndex === 0 ? { rowspan: 2 } : undefined}
    renderCell={({ column, record }) => column.dataIndex === "depot" ? "Depot " + record.depot : String(record.units)}
    summary={() => [{ key: "total", depot: "Total", units: 30 }]}
    renderCellElement={renderCellElement} onCellClick={click} />);
  const north = view.getByText("Depot North").closest("td")!;
  expect(north.rowSpan).toBe(2);
  expect(north.getAttribute("data-custom-cell")).toBe("a:depot");
  expect(view.queryByText("Depot South")).toBeNull();
  expect(view.getByText("Total").closest("td")?.getAttribute("data-custom-cell")).toBe("total:depot");
  expect(north.parentElement?.querySelector("td[data-custom-cell]")).toBe(north);
  expect(north.parentElement?.querySelector("td:first-child")?.hasAttribute("data-custom-cell")).toBe(false);
  fireEvent.click(north);
  expect(click.mock.calls[0][0]).toBe(rows[0]);
});

it("lets a virtual cell override its own header references while keeping the generated row positions", () => {
  const custom: CellElementRenderer = scope => <td {...scope.props}
    headers={scope.column.dataIndex === "depot" ? scope.props.headers?.split(" ").at(-1) : scope.props.headers} />;
  const view = render(<Table columns={columns} data={rows} pagination={false}
    virtualListProps={{ height: 30, buffer: 0, estimatedSize: 30, fixedSize: true }}
    renderCellElement={custom} />);
  const cell = view.getByText("North").closest("td")!;
  const associated = document.getElementById(cell.headers);
  expect(associated?.textContent).toBe("Depot");
  expect(associated?.closest("table")).toBe(cell.closest("table"));
  expect(cell.closest("table")?.getAttribute("aria-rowcount")).toBe("4");
  expect(cell.closest("tr")?.getAttribute("aria-rowindex")).toBe("3");
});
