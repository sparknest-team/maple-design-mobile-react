import {cleanup, fireEvent, render} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {Table, type TableProps} from "../index";

afterEach(cleanup);
const columns = [
  {dataIndex:"route",title:"Route"},
  {dataIndex:"units",title:"Units"},
];
const data = [{key:"a", route:"North",units:2},{key:"b",route:"South",units:3}];

it("starts column indices at business fields unless spanAll includes selection", () => {
  const spanMethod: TableProps["spanMethod"] = ({rowIndex,columnIndex}) =>
    rowIndex === 0 && columnIndex === 0 ? {colspan:2} : undefined;
  const draw = (spanAll: boolean) => <Table columns={columns} data={data} rowSelection={{}}
    pagination={false} spanMethod={spanMethod} spanAll={spanAll}/>;
  const view = render(draw(false));
  const row = view.container.querySelector("tbody tr") as HTMLTableRowElement;
  const headers = view.getAllByRole("columnheader");
  expect(row.cells[0].querySelector("input")).toBeTruthy();
  expect(row.cells[1].textContent).toBe("North");
  expect(row.cells[1].colSpan).toBe(2);
  expect(row.cells[1].headers.split(" ")).toEqual(headers.slice(1).map(header=>header.id));
  view.rerender(draw(true));
  expect(row.cells[0].colSpan).toBe(2);
  expect(row.cells[0].headers.split(" ")).toEqual(headers.slice(0,2).map(header=>header.id));
  expect(row.cells[1].textContent).toBe("2");
});

it("keeps vertically merged rows in the same native row group and restores separate groups when removed", () => {
  const records = Array.from({length:80}, (_,i)=>({key:String(i),route:"North",units:i}));
  const draw = (merge: boolean) => <Table columns={columns} data={records} pagination={false}
    virtualListProps={{height:80, estimatedSize:30, buffer:0}}
    spanMethod={({rowIndex,columnIndex})=>rowIndex===0 && columnIndex===0 && merge ? {rowspan:2} : undefined}/>;
  const view = render(draw(true));
  const body = view.container.querySelector("tbody")!;
  expect(body.rows[0].cells[0].rowSpan).toBe(2);
  expect(body.rows[1].cells.length).toBe(1);
  expect(body.rows[1].cells[0].textContent).toBe("1");
  view.rerender(draw(false));
  expect(view.container.querySelectorAll("tbody[data-virtual-index]").length).toBeGreaterThan(0);
  expect(view.container.querySelectorAll("tbody tr").length).toBeLessThan(80);
});

it("mounts complete overlapping row spans only when their group intersects the virtual window", () => {
  const data = Array.from({length:1000}, (_,n) => ({key:String(n), route:n, depot:n}));
  const view = render(<Table data={data} columns={[{dataIndex:"route"}, {dataIndex:"depot"}]}
    pagination={false} virtualListProps={{height:40, estimatedSize:20, fixedSize:true, buffer:0}}
    spanMethod={({rowIndex,columnIndex}) => {
      if (rowIndex===20 && columnIndex===0) return {rowspan:3};
      if (rowIndex===22 && columnIndex===1) return {rowspan:3};
    }}/>);
  const viewport = view.container.querySelector(".mp-table-body")!;
  expect(view.container.querySelector("tbody[data-virtual-index='20']")).toBeNull();
  fireEvent.scroll(viewport, {target:{scrollTop:460}});
  const group = view.container.querySelector<HTMLTableSectionElement>("tbody[data-virtual-index='20']")!;
  expect(group.rows.length).toBe(5);
  expect(group.rows[0].cells[0].rowSpan).toBe(3);
  expect(group.rows[2].cells[0].rowSpan).toBe(3);
  expect(view.container.querySelectorAll("tbody[data-virtual-index] tr").length).toBeLessThan(10);
  fireEvent.scroll(viewport, {target:{scrollTop:1200}});
  expect(view.container.querySelector("tbody[data-virtual-index='20']")).toBeNull();
  expect(view.container.querySelector("tbody[data-virtual-index='60']")).toBeTruthy();
});

it("preserves a measured merged group's full height when scrolling past and back", () => {
  const bounds = vi.spyOn(HTMLTableSectionElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLTableSectionElement) {
      return new DOMRect(0, 0, 200, this.dataset.virtualCount === "3" ? 90 : this.tagName === "TBODY" ? 20 : 0);
    });
  try {
    const records = Array.from({length: 40}, (_, key) => ({key: String(key), route: key}));
    const view = render(<Table columns={[{dataIndex: "route"}]} data={records} pagination={false}
      virtualListProps={{height: 40, estimatedSize: 20, buffer: 0}}
      spanMethod={({rowIndex}) => rowIndex === 0 ? {rowspan: 3} : undefined}/>);
    const viewport = view.container.querySelector(".mp-table-body")!;
    const firstVisible = () => viewport.querySelector<HTMLTableSectionElement>("tbody[data-virtual-index]")!;
    expect(firstVisible().rows.length).toBe(3);
    fireEvent.scroll(viewport, {target: {scrollTop: 90}});
    expect(firstVisible().dataset.virtualIndex).toBe("3");
    const spacer = firstVisible().previousElementSibling as HTMLTableSectionElement;
    expect(spacer.rows[0].cells[0].style.height).toBe("90px");
    fireEvent.scroll(viewport, {target: {scrollTop: 89}});
    expect(firstVisible().rows[0].cells[0].rowSpan).toBe(3);
  } finally {
    bounds.mockRestore();
  }
});
