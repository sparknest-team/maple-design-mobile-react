import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Table, type TableColumnData } from "../index";

afterEach(cleanup);
const columns: TableColumnData[] = [
  {title:"Order", dataIndex:"key"},
  {title:"Units", dataIndex:"items[0].units", sortable:{sortDirections:["descend"]}},
  {title:"Note", dataIndex:"note"},
];
const data = [2, 8, 4].map((units, index) => ({
  key:String(index), items:[{units}], note:index === 0 ? "pickup" : null,
}));

it("recalculates nested totals after sorting and changing page", () => {
  const view = render(<Table data={data} columns={columns} summary summaryText="Page total"
    pagination={{defaultPageSize:2}} renderPagination={({onChange}) => <button onClick={() => onChange(2)}>Next</button>}/>);
  const values = () => Array.from(view.container.querySelectorAll("tfoot td"), cell => cell.textContent);
  expect(values()).toEqual(["Page total","10",""]);
  fireEvent.click(view.getByRole("button", {name:"Units"}));
  expect(values()).toEqual(["Page total","12","0"]);
  fireEvent.click(view.getByRole("button", {name:"Next"}));
  expect(values()).toEqual(["Page total","2",""]);
});

it("renders merged custom totals with header associations and source records", () => {
  const subtotal = {key:"subtotal",note:"Checked"};
  const summary = vi.fn(() => [subtotal]);
  const cellClick = vi.fn();
  const view = render(<Table data={data} columns={columns} summary={summary}
    summarySpanMethod={({columnIndex}) => columnIndex === 0 ? {colspan:2} : undefined}
    renderSummaryCell={({record,column}) => record[column.dataIndex!]}
    onCellClick={cellClick}/>);
  expect(summary).toHaveBeenCalledWith(expect.objectContaining({data}));
  const cells = view.container.querySelectorAll<HTMLTableCellElement>("tfoot td");
  expect(cells).toHaveLength(2);
  expect(cells[0].colSpan).toBe(2);
  expect(cells[0].headers.split(" ")).toEqual([
    view.getByRole("columnheader", {name:"Order"}).id,
    view.getByRole("columnheader", {name:"Units"}).id,
  ]);
  fireEvent.click(cells[1]);
  expect(cellClick.mock.calls[0][0]).toBe(subtotal);
});

it("totals the entire page when only some virtual rows are mounted", () => {
  const records = Array.from({length:100}, (_,i) => ({key:String(i),items:[{units:2}]}));
  const view = render(<Table data={records} columns={columns} pagination={false}
    virtualListProps={{height:60,estimatedSize:30,buffer:0}} summary/>);
  expect(view.container.querySelectorAll("tbody tr").length).toBeLessThan(100);
  expect(view.container.querySelector("tfoot td:nth-child(2)")?.textContent).toBe("200");
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("102");
  expect(view.container.querySelector("tfoot tr")?.getAttribute("aria-rowindex")).toBe("102");
});
