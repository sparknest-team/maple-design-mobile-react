import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table, { type TableProps } from "../index";

afterEach(() => {
  cleanup();
  Table.setPropsDefaults({ renderSummaryCell: undefined });
});

const data = [{ key: "a", depot: "North", units: 20 }, { key: "b", depot: "South", units: 10 }];
const total = { key: "subtotal", depot: "Page total", units: 30 };
const columns = [{ title: "Depot", dataIndex: "depot" }, { title: "Units", dataIndex: "units" }];

it("applies summary-cell renderers only to the summary and preserves native cell semantics", () => {
  const configured = vi.fn<NonNullable<TableProps["renderSummaryCell"]>>(({ record, column }) => (
    <strong>{String(record[column.dataIndex!])}</strong>
  ));
  const click = vi.fn();
  Table.setPropsDefaults({ renderSummaryCell: configured });
  const draw = (renderSummaryCell?: TableProps["renderSummaryCell"]) => <Table data={data} columns={columns}
    rowNumber pagination={false} summary={() => [total]} renderSummaryCell={renderSummaryCell}
    onCellClick={click} />;
  const view = render(draw());
  const body = view.container.querySelector("tbody")!;
  const footer = view.container.querySelector("tfoot")!;
  expect(body.querySelector("strong")).toBeNull();
  expect(body.querySelector("tr")?.cells).toHaveLength(2);
  expect(footer.querySelector("strong")?.textContent).toBe("Page total");
  const units = footer.querySelector<HTMLTableCellElement>("td[data-column-key=units]")!;
  expect(units.querySelector("strong")?.textContent).toBe("30");
  expect(document.getElementById(units.headers)?.textContent).toBe("Units");
  expect(configured.mock.calls.every(([scope]) => scope.record === total && scope.rowIndex === 0)).toBe(true);
  fireEvent.click(units);
  expect(click.mock.calls[0][0]).toBe(total);

  view.rerender(draw(({ record, column }) => column.dataIndex === "units" ? `${record.units} units` : record.depot));
  expect(units.textContent).toBe("30 units");
  expect(units.querySelector("strong")).toBeNull();
  expect(body.textContent).toBe("North20South10");
});
