import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Table,defineTableConfig,type TableColumnData,type TableInstance} from "../index";
afterEach(cleanup);
const records=[{key:"a",bin:{units:7}},{key:"b",bin:{units:3}},{key:"c",bin:{units:9}}];
const column:TableColumnData={dataIndex:"bin.units",title:"Units",sortable:{sortDirections:["descend","ascend"]}};
const firstColumn = (root:HTMLElement) => Array.from(root.querySelectorAll("tbody tr"),row=>row.textContent);

it("cycles from the keyboard in the configured order, sorts before pagination and reports page rows and the complete order",()=>{
  const change=vi.fn(),sort=vi.fn();
  const view=render(<Table columns={[column]} data={records} pagination={{defaultPageSize:2}}
    onChange={change} onSorterChange={sort}/>);
  const title=view.getByRole("button",{name:"Units"});
  fireEvent.keyDown(title,{key:"Enter"});
  expect(view.getByRole("columnheader").getAttribute("aria-sort")).toBe("descending");
  expect(firstColumn(view.container)).toEqual(["9","7"]);
  const [current,extra,all]=change.mock.calls[0];
  expect(current[0]).toBe(records[2]);
  expect(extra).toMatchObject({type:"sorter",page:1,pageSize:2,sorter:{field:"bin.units",direction:"descend"}});
  expect(all.map((row:{key:string})=>row.key)).toEqual(["c","a","b"]);
  fireEvent.keyDown(title,{key:" "});
  expect(firstColumn(view.container)).toEqual(["3","7"]);
  fireEvent.click(title);
  expect(sort.mock.lastCall).toEqual(["bin.units",""]);
  expect(firstColumn(view.container)).toEqual(["7","3"]);
  expect(records.map(row=>row.key)).toEqual(["a","b","c"]);
});

it("honors an explicitly empty controlled order, server sorting and a direction-aware comparator",()=>{
  const change=vi.fn();
  const comparator=vi.fn((a:{key?:string},b:{key?:string},context:{direction:string})=>
    (context.direction==="ascend"?1:-1)*String(a.key).localeCompare(String(b.key)));
  const field=(opts:Partial<NonNullable<TableColumnData["sortable"]>>)=>
    <Table columns={[{...column,sortable:{...column.sortable!,...opts}}]} data={records} pagination={false} onChange={change}/>;
  const view=render(field({sortOrder:""}));
  fireEvent.click(view.getByRole("button",{name:"Units"}));
  expect(change.mock.lastCall?.[1].sorter).toBeUndefined();
  expect(firstColumn(view.container)).toEqual(["7","3","9"]);
  view.rerender(field({sortOrder:"descend",sorter:true}));
  expect(view.getByRole("columnheader").getAttribute("aria-sort")).toBe("descending");
  expect(firstColumn(view.container)).toEqual(["7","3","9"]);
  view.rerender(field({sortOrder:"descend",sorter:comparator}));
  expect(firstColumn(view.container)).toEqual(["9","3","7"]);
  expect(comparator.mock.calls[0][2]).toEqual({direction:"descend",dataIndex:"bin.units"});
});

it("keeps nested controls independent and restores the declared default via the table instance",()=>{
  const ref=createRef<TableInstance>(), nested=vi.fn(), sort=vi.fn();
  const options={...column,title:()=> <span>Units <button onClick={nested}>Details</button></span>,
    sortable:{...column.sortable!,defaultSortOrder:"ascend" as const}};
  const view=render(<Table ref={ref} columns={[options]} data={records} pagination={false} onSorterChange={sort}/>);
  expect(firstColumn(view.container)).toEqual(["3","7","9"]);
  fireEvent.click(view.getByRole("button",{name:"Details"}));
  expect(nested).toHaveBeenCalledOnce();
  expect(sort).not.toHaveBeenCalled();
  act(()=>ref.current?.clearSorters());
  expect(firstColumn(view.container)).toEqual(["7","3","9"]);
  act(()=>ref.current?.resetSorters());
  expect(firstColumn(view.container)).toEqual(["3","7","9"]);
});

it("reveals the plain header title only while it is clipped and keeps the focused sorter mounted", () => {
  let width = 60;
  const clientWidth = vi.spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("mp-table-th-label") ? width : 0;
    });
  const scrollWidth = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("mp-table-th-label") ? 200 : 0;
    });
  try {
    const onSort = vi.fn();
    const renderTable = (text: string) => <Table columns={[{
      ...column, title: () => <strong>{text}</strong>, ellipsis: true, tooltip: true,
    }]} data={records} pagination={false} onSorterChange={onSort} />;
    const view = render(renderTable("Units per international shipment"));
    const sorter = view.getByRole("button", { name: "Units per international shipment" });
    act(() => sorter.focus());
    expect(view.getByRole("tooltip").textContent).toBe("Units per international shipment");
    expect(sorter.getAttribute("aria-describedby")).toBe(view.getByRole("tooltip").id);
    fireEvent.keyDown(sorter, { key: "Enter" });
    expect(onSort.mock.calls).toEqual([["bin.units", "descend"]]);

    width = 245;
    view.rerender(renderTable("Units per shipment"));
    expect(view.getByRole("button", { name: "Units per shipment" })).toBe(sorter);
    expect(document.activeElement).toBe(sorter);
    expect(view.queryByRole("tooltip")).toBeNull();
    expect(sorter.hasAttribute("aria-describedby")).toBe(false);
    fireEvent.mouseEnter(sorter);
    expect(view.queryByRole("tooltip")).toBeNull();
  } finally {
    clientWidth.mockRestore();
    scrollWidth.mockRestore();
  }
});

it("filters before sorting and pagination, keeps rejected child records out of change payloads, and resets only requested fields",()=>{
  const ref=createRef<TableInstance>(), change=vi.fn(), filter=vi.fn();
  const data=[{key:"a",zone:"west",units:1,children:[{key:"a1",zone:"east",units:2}]},
    {key:"b",zone:"east",units:4},{key:"c",zone:"west",units:5}];
  const columns:TableColumnData[]=[
    {dataIndex:"zone",title:"Zone",filterable:{defaultFilteredValue:["west"],filter:(values,row)=>values.includes(row.zone)}},
    {dataIndex:"units",title:"Units",sortable:{sortDirections:["descend"],defaultSortOrder:"descend"},
      filterable:{filteredValue:["odd"],filter:(_,row)=>row.units%2===1}},
  ];
  const view=render(<Table ref={ref} columns={columns} data={data} onFilterChange={filter} onChange={change}
    pagination={{defaultPageSize:1}} renderPagination={({total})=><span>Total {total}</span>}/>);
  expect(firstColumn(view.container)).toEqual(["west5"]);
  expect(view.getByText("Total 2")).toBeTruthy();
  act(()=>ref.current?.clearFilters("zone"));
  expect(filter.mock.calls).toEqual([["zone",[]]]);
  const [page,extra,all]=change.mock.lastCall!;
  expect(page[0]).toBe(data[2]);
  expect(extra.filters).toEqual({zone:[],units:["odd"]});
  expect(all.map((row:{key:string})=>row.key)).toEqual(["c","a"]);
  expect(all[1].children).toEqual([]);
  expect(data[0].children).toHaveLength(1);
  act(()=>ref.current?.resetFilters(["zone"]));
  expect(change.mock.lastCall?.[1].filters).toEqual({zone:["west"],units:["odd"]});
  act(()=>ref.current?.clearFilters([]));
  expect(filter.mock.lastCall).toEqual(["units",[]]);
  expect(change.mock.lastCall?.[1].filters).toEqual({zone:[],units:["odd"]});
});

it("keeps a fixed action column independent of a sortable field with the same dataIndex", () => {
  const draw = (dir: "ltr" | "rtl", enabled: boolean) => <Table dir={dir} columns={[column]} data={records}
    pagination={false} extraColumn={enabled && {dataIndex:"bin.units"}}
    renderExtraHeader={() => "Actions"} renderExtraCell={({record}) => <input aria-label={"Edit " + record.key}/>}/>;
  const view = render(draw("ltr", true));
  fireEvent.click(view.getByRole("button", {name:"Units"}));
  const editor = view.getByRole("textbox", {name:"Edit c"}) as HTMLInputElement;
  const cell = editor.closest("td")!;
  expect(view.container.querySelector("tbody tr")).toBe(cell.parentElement);
  expect(cell.classList.contains("mp-table-col-sorted")).toBe(false);
  expect(document.getElementById(cell.headers)?.textContent).toBe("Actions");
  expect(view.getByRole("columnheader", {name:"Actions"}).hasAttribute("aria-sort")).toBe(false);
  expect(view.container.querySelector<HTMLTableColElement>("col:last-child")?.style.width).toBe("28px");
  fireEvent.change(editor, {target:{value:"pending edit"}});
  view.rerender(draw("rtl", true));
  expect(cell.parentElement?.firstElementChild).toBe(cell);
  expect(view.getByRole("textbox", {name:"Edit c"})).toBe(editor);
  expect(editor.value).toBe("pending edit");
  view.rerender(draw("rtl", false));
  expect(view.queryByRole("columnheader", {name:"Actions"})).toBeNull();
});

it("computes row classes from the raw record and visible page index after sorting", () => {
  const rowClass = vi.fn((row: (typeof records)[number], index: number) => [
    "shipment", { first: index === 0, bulk: row.bin.units > 8 },
  ]);
  const config = defineTableConfig<(typeof records)[number]>({
    rowKey: "key", data: records, columns: [{dataIndex:"bin.units", title:"Units",
      sortable:{sortDirections:["descend"]}}], rowClass, pagination: {defaultPageSize:2},
  });
  const view = render(<Table {...config}/>);
  fireEvent.click(view.getByRole("button", {name:"Units"}));
  const row = view.container.querySelector("tbody tr")!;
  expect(row.getAttribute("data-row-key")).toBe("c");
  expect(row.className.split(" ")).toEqual(expect.arrayContaining(["mp-table-tr", "shipment", "first", "bulk"]));
  expect(rowClass.mock.calls.some(([record, index]) => record === records[2] && index === 0)).toBe(true);
});

it("isolates filter callback arrays while sorting and paging through the accepted records", () => {
  const ref = createRef<TableInstance>();
  const active = ["active"];
  const data = [
    { key: "west", zone: "west", state: "active", rank: 5 },
    { key: "east", zone: "east", state: "active", rank: 10 },
    { key: "inactive", zone: "east", state: "inactive", rank: 20 },
  ];
  const columns: TableColumnData[] = [
    { dataIndex: "zone", filterable: { defaultFilteredValue: ["west"], filter: (values, row) => values.includes(row.zone) } },
    { dataIndex: "state", filterable: { filteredValue: active, filter: (values, row) => values.includes(row.state) } },
    { dataIndex: "rank", sortable: { defaultSortOrder: "descend", sortDirections: ["descend", "ascend"] } },
  ];
  const events: unknown[] = [];
  const view = render(<Table ref={ref} columns={columns} data={data} pagination={{ defaultPageSize: 1 }}
    renderPagination={({ onChange }) => <button onClick={() => onChange(2)}>Next page</button>}
    onFilterChange={(_field, requested, effective?: Record<string, string[]>) => {
      requested.push("absent");
      effective?.state.splice(0, 1, "inactive");
    }}
    onSorterChange={(_field, _direction, effective?: { direction: "ascend" | "descend" }) => {
      if (effective) effective.direction = "ascend";
    }}
    onChange={(current, extra, all) => {
      events.push({
        type: extra.type,
        keys: current.map(row => row.key),
        order: all?.map(row => row.key),
        zone: extra.filters?.zone?.slice(),
        state: extra.filters?.state?.slice(),
      });
      extra.filters?.zone?.push("absent");
      extra.filters?.state?.splice(0, 1, "inactive");
    }} />);
  const visibleRanks = () => [...view.container.querySelectorAll("tbody tr td:nth-child(3)")].map(cell => cell.textContent);

  expect(visibleRanks()).toEqual(["5"]);
  act(() => ref.current?.clearFilters("zone"));
  expect(visibleRanks()).toEqual(["10"]);
  fireEvent.click(view.getByRole("button", { name: "Next page" }));
  expect(visibleRanks()).toEqual(["5"]);
  act(() => ref.current?.resetSorters());
  expect(visibleRanks()).toEqual(["5"]);
  expect(events).toEqual([
    { type: "filter", keys: ["east"], order: ["east", "west"], zone: [], state: ["active"] },
    { type: "pagination", keys: ["west"], order: ["east", "west"], zone: [], state: ["active"] },
    { type: "sorter", keys: ["west"], order: ["east", "west"], zone: [], state: ["active"] },
  ]);
  expect(active).toEqual(["active"]);
});
