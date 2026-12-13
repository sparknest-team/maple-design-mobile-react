import {tableProps} from "../props";
import { TableDirection } from "../structure";
import {Activity, createRef, StrictMode, useState} from "react";
import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {hydrateRoot} from "react-dom/client";
import {renderToString} from "react-dom/server";
import {afterEach,expect,it,vi} from "vitest";
import {Table} from "../Table";
import type {TableColumnData,TableData,TableRowKey} from "../types";
import type {TableInstance} from "../index";

afterEach(cleanup);

it("restores the public expander after suspending a pending child load", () => {
  const jobs: ((children: {key:string;name:string;isLeaf:boolean}[]) => void)[] = [];
  const data = [{key:"branch",name:"Branch"}];
  const loadMore = (_record: unknown, done: typeof jobs[number]) => {jobs.push(done);};
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Table data={data} columns={[{dataIndex:"name"}]} pagination={false} loadMore={loadMore}/>
  </Activity>;
  const view = render(tree("visible"));
  const expander = () => within(view.getByText("Branch").closest("tr")!).getByRole("button");
  fireEvent.click(expander());
  expect(jobs).toHaveLength(1);
  view.rerender(tree("hidden"));
  act(() => jobs[0]([{key:"stale",name:"Obsolete child",isLeaf:true}]));
  view.rerender(tree("visible"));
  expect(view.queryByText("Obsolete child")).toBeNull();
  fireEvent.click(expander());
  expect(jobs).toHaveLength(2);
  act(() => jobs[1]([{key:"fresh",name:"Fresh child",isLeaf:true}]));
  fireEvent.click(expander());
  expect(view.getByText("Fresh child")).toBeTruthy();
});

it("reports a rejected child loader and allows retry from the table expander", async () => {
  const cause = new Error("Unable to load children");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    type Done = (children: { key: string; name: string; isLeaf: boolean }[]) => void;
    const loadMore = vi.fn()
      .mockImplementationOnce(() => Promise.reject(cause))
      .mockImplementation((_: unknown, done: Done) => done([{key:"child", name:"Loaded child", isLeaf:true}]));
    const view = render(<Table data={[{key:"branch", name:"Branch"}]} columns={[{dataIndex:"name"}]}
      pagination={false} loadMore={loadMore} />);
    const expander = () => within(view.getByText("Branch").closest("tr")!).getByRole("button");
    await act(async () => { fireEvent.click(expander()); });
    expect(reportError).toHaveBeenCalledExactlyOnceWith(cause);
    expect(expander().getAttribute("aria-busy")).toBeNull();
    fireEvent.click(expander());
    expect(loadMore).toHaveBeenCalledTimes(2);
    expect(view.queryByText("Loaded child")).toBeNull();
    fireEvent.click(expander());
    expect(view.getByText("Loaded child")).toBeTruthy();
    expect(loadMore).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each([false, true])("selects all eligible rows on the accepted page in the same batch (controlled=%s)", controlled => {
  const ref = createRef<TableInstance>();
  const changed = vi.fn();
  const view = render(<Table ref={ref} columns={[{dataIndex:"name",title:"Name"}]}
    data={[{key:"a",name:"First"},{key:"b",name:"Second"},{key:"c",name:"Third",disabled:true},
      {key:"d",name:"Fourth"}]}
    pagination={controlled ? {modelValue:1,pageSize:1} : {defaultPageSize:1}}
    rowSelection={{}} defaultSelectedKeys={["retained"]} onSelectedKeysChange={changed}
    renderPagination={({onChange,onPageSizeChange}) => <button onClick={() => {
      onChange(2);
      onPageSizeChange(2);
      ref.current!.selectAll();
    }}>Select page</button>} />);
  fireEvent.click(view.getByRole("button", {name:"Select page"}));
  expect(changed.mock.calls).toEqual([[["retained", controlled ? "a" : "d"]]]);
  expect(view.queryByText(controlled ? "First" : "Fourth")).toBeTruthy();
});

it.each([
  ["filter", false, "b"],
  ["sort", false, "a"],
  ["both", false, "b"],
  ["both", true, "a"],
] as const)("selects from the effective rows after clearing %s (controlled=%s)", (criteria, controlled, expected) => {
  const api = createRef<TableInstance>();
  const selected = vi.fn();
  const columns: TableColumnData[] = [
    {
      dataIndex: "score",
      title: "Score",
      sortable: {
        sortDirections: ["ascend", "descend"],
        ...(controlled ? { sortOrder: "ascend" } : { defaultSortOrder: "ascend" }),
      },
    },
    {
      dataIndex: "bucket",
      title: "Bucket",
      filterable: {
        filters: [{ text: "Keep", value: "keep" }],
        filter: (values, row) => values.includes(String(row.bucket)),
        ...(controlled ? { filteredValue: ["keep"] } : { defaultFilteredValue: ["keep"] }),
      },
    },
  ];
  const view = render(
    <Table
      ref={api}
      columns={columns}
      data={[
        { key: "a", score: 30, bucket: "keep" },
        { key: "b", score: 10, bucket: "skip" },
        { key: "c", score: 20, bucket: "keep" },
      ]}
      pagination={{ defaultPageSize: 1 }}
      rowSelection={{}}
      defaultSelectedKeys={["retained"]}
      onSelectedKeysChange={selected}
      renderPagination={({ onChange }) => (
        <button onClick={() => {
          const table = api.current!;
          if (criteria !== "sort") table.clearFilters();
          if (criteria !== "filter") table.clearSorters();
          if (criteria === "both") onChange(2);
          table.selectAll();
        }}>Clear and select</button>
      )}
    />,
  );
  fireEvent.click(view.getByRole("button", { name: "Clear and select" }));
  expect(selected.mock.calls).toEqual([[["retained", expected]]]);
});

it.each(["onSelect", "onSelectionChange"] as const)(
  "keeps a replacement selection made inside %s", callback => {
    const ref = createRef<TableInstance>();
    const changed = vi.fn(), updated = vi.fn(), selected = vi.fn();

    function Fixture() {
      const [keys, setKeys] = useState<TableRowKey[]>(["a"]);
      return <Table ref={ref} selectedKeys={keys} rowSelection={{}} pagination={false}
        columns={[{ dataIndex: "name" }]}
        data={[{ key: "a", name: "First" }, { key: "b", name: "Second" }]}
        onSelect={next => {
          selected(next);
          if (callback === "onSelect") ref.current!.select(["a", "b"], false);
        }}
        onSelectionChange={next => {
          changed(next);
          if (callback === "onSelectionChange" && next.length) ref.current!.select(["a", "b"], false);
        }}
        onSelectedKeysChange={next => {
          updated(next);
          setKeys(next);
        }} />;
    }

    const view = render(<Fixture />);
    const checkbox = (name: string) =>
      within(view.getByText(name).closest("tr")!).getByRole("checkbox") as HTMLInputElement;
    fireEvent.click(checkbox("Second"));

    expect(selected).toHaveBeenCalledExactlyOnceWith(["a", "b"]);
    expect(changed.mock.calls).toEqual(callback === "onSelect" ? [[[]]] : [[["a", "b"]], [[]]]);
    expect(updated).toHaveBeenCalledExactlyOnceWith([]);
    expect(checkbox("First").checked).toBe(false);
    expect(checkbox("Second").checked).toBe(false);
  },
);

it("keeps the latest filter when a clear callback immediately restores it", () => {
  const ref = createRef<TableInstance>();
  const observed = vi.fn(), results = vi.fn();
  const view = render(<Table ref={ref} pagination={false}
    data={[
      { key: "west", zone: "west", state: "active" },
      { key: "east", zone: "east", state: "active" },
      { key: "archived", zone: "west", state: "archived" },
    ]}
    columns={[
      { dataIndex: "zone", filterable: { defaultFilteredValue: ["west"], filter: (values, row) => values.includes(row.zone) } },
      { dataIndex: "state", filterable: { defaultFilteredValue: ["active"], filter: (values, row) => values.includes(row.state) } },
    ]}
    onFilterChange={(field, values) => {
      observed(field, values);
      if (field === "zone" && values.length === 0) ref.current!.resetFilters("zone");
    }}
    onChange={(rows, extra) => results(rows.map(row => row.key), extra.filters)} />);

  act(() => ref.current!.clearFilters());

  expect(observed.mock.calls).toEqual([["zone", []], ["zone", ["west"]]]);
  expect(results.mock.calls).toEqual([[["west"], { zone: ["west"], state: ["active"] }]]);
  expect(view.getAllByRole("row").slice(1).map(row => row.textContent)).toEqual(["westactive"]);
});

it("keeps the latest order when a reset callback immediately clears sorting", () => {
  const ref = createRef<TableInstance>();
  const observed = vi.fn(), results = vi.fn();
  const view = render(<Table ref={ref} pagination={false}
    data={[{ key: "a", score: 10 }, { key: "b", score: 20 }]}
    columns={[{ dataIndex: "score", sortable: { defaultSortOrder: "descend", sortDirections: ["descend", "ascend"] } }]}
    onSorterChange={(field, direction) => {
      observed(field, direction);
      if (direction === "descend") ref.current!.clearSorters();
    }}
    onChange={(rows, extra) => results(rows.map(row => row.key), extra.sorter)} />);

  act(() => ref.current!.resetSorters());

  expect(observed.mock.calls).toEqual([["score", "descend"], ["score", ""]]);
  expect(results.mock.calls).toEqual([[["a", "b"], undefined]]);
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(["10", "20"]);
});

it.each(["onExpand", "onExpandedChange"] as const)(
  "keeps the replacement expansion requested inside %s", callback => {
    const ref = createRef<TableInstance>();
    const changed = vi.fn(), updated = vi.fn();
    let replace = true;

    function Fixture() {
      const [keys, setKeys] = useState<TableRowKey[]>([]);
      return <Table ref={ref} expandedKeys={keys} pagination={false}
        columns={[{ dataIndex: "name" }]} data={[{ key: "a", name: "First" }]}
        expandable={{ expandedRowRender: () => "Row details" }}
        onExpand={() => {
          if (replace && callback === "onExpand") ref.current!.expandAll(false);
        }}
        onExpandedChange={next => {
          changed(next);
          if (replace && callback === "onExpandedChange" && next.length) ref.current!.expandAll(false);
        }}
        onExpandedKeysChange={next => {
          updated(next);
          setKeys(next);
        }} />;
    }

    const view = render(<Fixture />);
    const toggle = within(view.getByText("First").closest("tr")!).getByRole("button");
    fireEvent.click(toggle);

    expect(changed.mock.calls).toEqual(callback === "onExpand" ? [[[]]] : [[["a"]], [[]]]);
    expect(updated).toHaveBeenCalledExactlyOnceWith([]);
    expect(view.queryByText("Row details")).toBeNull();

    replace = false;
    fireEvent.click(toggle);
    expect(updated).toHaveBeenLastCalledWith(["a"]);
    expect(view.getByText("Row details")).toBeTruthy();
  },
);

it("expands all source rows without adding cached descendants to the expansion model", () => {
  const ref = createRef<TableInstance>();
  const changes = vi.fn();
  const data = [{key:"remote", name:"Remote branch"}, {
    key:"local", name:"Local branch", children:[{key:"local-child", name:"Local child", isLeaf:true}],
  }];
  const loadMore = vi.fn((_record: TableData, done: (children: TableData[]) => void) => {
    done([{key:"cached", name:"Cached child"}]);
  });
  const view = render(<Table ref={ref} data={data} columns={[{dataIndex:"name"}]} pagination={false}
    onExpandedKeysChange={changes} loadMore={loadMore} />);
  const saved = ref.current!;
  fireEvent.click(within(view.getByText("Remote branch").closest("tr")!).getByRole("button"));
  expect(view.getByText("Cached child")).toBeTruthy();
  expect(loadMore).toHaveBeenCalledOnce();

  act(() => saved.expand("cached"));
  expect(changes).toHaveBeenLastCalledWith(["remote","cached"]);
  act(() => saved.expandAll());
  expect(changes).toHaveBeenLastCalledWith(["remote","local","local-child"]);
  expect(view.getByText("Cached child")).toBeTruthy();
  expect(view.getByText("Local child")).toBeTruthy();
  expect(loadMore).toHaveBeenCalledOnce();
});

it("runs retained instance commands against the current rows, columns and callbacks", () => {
  const ref = createRef<TableInstance>();
  const oldSelection = vi.fn(), selection = vi.fn(), expanded = vi.fn(), filtered = vi.fn(), sorted = vi.fn();
  const table = (latest: boolean) => {
    const field = latest ? "next" : "old";
    return <Table ref={ref}
      columns={[{dataIndex:field, title:field,
        filterable:{filters:[], filter:() => true}, sortable:{sortDirections:["ascend"]}}]}
      data={latest ? [{key:"x"}, {key:"y"}] : [{key:"a"}, {key:"b"}]}
      pagination={{modelValue: latest ? 2 : 1, pageSize:1}}
      rowSelection={{type:"checkbox"}} selectedKeys={[latest ? "keep" : "old"]}
      expandedKeys={[latest ? "persist" : "old"]}
      onSelectionChange={latest ? selection : oldSelection}
      onExpandedChange={latest ? expanded : undefined}
      onFilterChange={latest ? filtered : undefined}
      onSorterChange={latest ? sorted : undefined}/>;
  };
  const view = render(table(false));
  const {select, selectAll, expand, expandAll, clearFilters, resetSorters} = ref.current!;
  view.rerender(table(true));
  act(() => {
    select("x");
    selectAll();
    expand("y");
    expandAll();
    clearFilters();
    resetSorters();
  });
  expect(oldSelection).not.toHaveBeenCalled();
  expect(selection.mock.calls.map(([keys]) => keys)).toEqual([["keep","x"], ["keep","y"]]);
  expect(expanded.mock.calls.map(([keys]) => keys)).toEqual([["persist","y"], ["x","y"]]);
  expect(filtered.mock.calls[0]?.slice(0, 2)).toEqual(["next", []]);
  expect(sorted.mock.calls[0]?.slice(0, 2)).toEqual(["next", ""]);

  view.unmount();
  act(() => { select("x"); expandAll(); clearFilters(); resetSorters(); });
  expect(selection).toHaveBeenCalledTimes(2);
  expect(expanded).toHaveBeenCalledTimes(2);
  expect(filtered).toHaveBeenCalledOnce();
  expect(sorted).toHaveBeenCalledOnce();
});

it.each([["filter", false], ["sorter", false], ["filter", true]] as const)(
  "reports combined state when %s clears first (controlled: %s)",
  (first, controlled) => {
    const api = createRef<TableInstance>(), change = vi.fn();
    const rows = [
      {key:"a", score:30, bucket:"keep"},
      {key:"b", score:10, bucket:"skip"},
      {key:"c", score:20, bucket:"keep"},
    ];
    const columns: TableColumnData[] = [
      {dataIndex:"score", title:"Score", sortable:{
        sortDirections:["ascend", "descend"],
        ...(controlled ? {sortOrder:"ascend"} : {defaultSortOrder:"ascend"}),
      }},
      {dataIndex:"bucket", title:"Bucket", filterable:{
        filters:[{text:"Keep",value:"keep"}],
        filter:(values,row) => values.includes(String(row.bucket)),
        ...(controlled ? {filteredValue:["keep"]} : {defaultFilteredValue:["keep"]}),
      }},
    ];
    const view = render(<Table ref={api} columns={columns} data={rows} onChange={change}
      pagination={{defaultPageSize:1}}
      renderPagination={scope => <button onClick={() => {
        const table = api.current!;
        if (first === "filter") {
          table.clearFilters();
          table.clearSorters();
        } else {
          table.clearSorters();
          table.clearFilters();
        }
        scope.onChange(2);
      }}>Reset and page</button>}/>);
    fireEvent.click(view.getByRole("button", {name:"Reset and page"}));
    expect(change.mock.calls.map(([records, context, sorted]) => ({
      type:context.type,
      page:context.page,
      filters:context.filters.bucket,
      sort:context.sorter?.direction,
      visible:records.map((row: {key:string}) => row.key),
      all:sorted.map((row: {raw:{key:string}}) => row.raw.key),
    }))).toEqual(controlled ? [
      {type:"filter", page:1, filters:["keep"], sort:"ascend", visible:["c"], all:["c","a"]},
      {type:"sorter", page:1, filters:["keep"], sort:"ascend", visible:["c"], all:["c","a"]},
      {type:"pagination", page:2, filters:["keep"], sort:"ascend", visible:["a"], all:["c","a"]},
    ] : [
      first === "filter"
        ? {type:"filter", page:1, filters:[], sort:"ascend", visible:["b"], all:["b","c","a"]}
        : {type:"sorter", page:1, filters:["keep"], sort:undefined, visible:["a"], all:["a","c"]},
      {type:first === "filter" ? "sorter" : "filter", page:1, filters:[], sort:undefined, visible:["a"], all:["a","b","c"]},
      {type:"pagination", page:2, filters:[], sort:undefined, visible:["b"], all:["a","b","c"]},
    ]);
  },
);

it.each([false, true])("reports effective pagination during consecutive requests (controlled: %s)", controlled => {
  const change = vi.fn();
  const page = vi.fn(), size = vi.fn();
  const rows = Array.from({ length: 8 }, (_, index) => ({ key: String(index), label: "Row " + index }));
  const view = render(<Table data={rows} columns={[{ dataIndex: "label", title: "Label" }]}
    pagination={controlled ? {modelValue: 1, pageSize: 2} : {defaultPageSize: 2}}
    onChange={change} onPageChange={page} onPageSizeChange={size}
    renderPagination={scope => <button onClick={() => {
      scope.onChange(2);
      scope.onPageSizeChange(3);
    }}>Change page and size</button>}/>);
  fireEvent.click(view.getByRole("button", {name: "Change page and size"}));
  expect(page).toHaveBeenCalledExactlyOnceWith(2);
  expect(size).toHaveBeenCalledExactlyOnceWith(3);
  expect(change.mock.calls.map(([records, context]) => ({
    page: context.page, size: context.pageSize, type: context.type,
    keys: records.map((record: {key: string}) => record.key),
  }))).toEqual(controlled ? [
    {page: 1, size: 2, type: "pagination", keys: ["0", "1"]},
    {page: 1, size: 2, type: "pagination", keys: ["0", "1"]},
  ] : [
    {page: 2, size: 2, type: "pagination", keys: ["2", "3"]},
    {page: 2, size: 3, type: "pagination", keys: ["3", "4", "5"]},
  ]);
});

const columns:TableColumnData[]=[
  {title:"Shipment",children:[{title:"Depot",dataIndex:"stops[0].name"},{title:"Units",dataIndex:"units"}]},
  {title:"Status",dataIndex:"status"},
];
const records=[{id:0,stops:[{name:"North"}],units:0,status:false},{id:"0",stops:[],units:4,status:true}];

it("associates each cell with its own complete header chain and preserves row identity after reordering",()=>{
  const clicked=vi.fn();
  const table=(data:TableData[])=><StrictMode><Table columns={columns} data={data} rowKey="id" pagination={false} onRowClick={clicked}/></StrictMode>;
  const view=render(table(records));
  const row=view.getByText("North").closest("tr")!;
  const cells=within(row).getAllByRole("cell");
  expect(cells.map(cell=>cell.textContent)).toEqual(["North","0","false"]);
  const labels=cells.map(cell=>cell.getAttribute("headers")!.split(" ").map(id=>document.getElementById(id)?.textContent));
  expect(labels).toEqual([["Shipment","Depot"],["Shipment","Units"],["Status"]]);
  view.rerender(table([...records].reverse()));
  expect(view.getByText("North").closest("tr")).toBe(row);
  fireEvent.click(cells[0]);
  expect(clicked.mock.calls[0][0]).toBe(records[0]);
  expect(within(row.previousElementSibling as HTMLElement).getAllByRole("cell")[0].textContent).toBe("");
});

it("uses declarative columns inside fragments and preserves the source record for custom cells and events",()=>{
  const cell=vi.fn(), row=vi.fn();
  const view=render(<Table columns={columns} data={records} rowKey="id" pagination={false} onCellClick={cell} onRowClick={row}>
    <><Table.Column title="Packages" dataIndex="units" renderCell={({record,rowIndex})=><button>{rowIndex+1} · {record.units}</button>}/></>
  </Table>);
  expect(view.getAllByRole("columnheader")).toHaveLength(1);
  fireEvent.click(view.getByRole("button",{name:"1 · 0"}));
  expect(cell.mock.calls[0][0]).toBe(records[0]);
  expect(cell.mock.calls[0][1].dataIndex).toBe("units");
  expect(row.mock.calls[0][0]).toBe(records[0]);
});

it("pages local rows and displays a server page without applying its offset a second time",()=>{
  const change=vi.fn();
  const config={defaultPageSize:1,onChange:change};
  const view=render(<Table rowKey="id" columns={columns} data={records} pagination={config}
    renderPagination={({page,onChange})=><button onClick={()=>onChange(page+1)}>Next</button>}/>);
  expect(view.getByText("North")).toBeTruthy();
  fireEvent.click(view.getByText("Next"));
  expect(change).toHaveBeenCalledWith(2);
  expect(view.queryByText("North")).toBeNull();
  view.rerender(<Table rowKey="id" columns={columns} data={[records[0]]}
    pagination={{modelValue:7,pageSize:1,total:20}}/>);
  expect(view.getByText("North")).toBeTruthy();
});

it("renders structural markup on the server and empty content without dangling header references",()=>{
  const html=renderToString(<Table><Table.Thead><Table.Tr><Table.Th>Bin</Table.Th></Table.Tr></Table.Thead>
    <Table.Tbody><Table.Tr><Table.Td>Rack A</Table.Td></Table.Tr></Table.Tbody></Table>);
  expect(html).toContain("Rack A");
  expect(html).toContain("<thead>");
  const view=render(<Table columns={columns} showHeader={false} empty="No shipments"/>);
  expect(view.getByRole("cell").getAttribute("colspan")).toBe("3");
  view.rerender(<Table columns={columns} data={records} rowKey="id" showHeader={false} pagination={false}/>);
  expect(view.getAllByRole("cell").every(cell=>!cell.hasAttribute("headers"))).toBe(true);
});

it("moves the live pager and preserves its draft when resolving a new destination",async()=>{
  const target=document.body.appendChild(document.createElement("div"));
  const props={columns,data:records,rowKey:"id",paginationLeft:<input aria-label="Page draft"/>,stickyPagination:8};
  const ui = (container?: string | HTMLElement) => <StrictMode>
    <Table {...props} pagination={{container, defaultPageSize:1}}/>
    <div id="table-portal-test-target"/>
  </StrictMode>;
  const warn=vi.spyOn(console,"warn").mockImplementation(()=>{});
  try {
    const view=render(ui());
    const input=view.getByRole("textbox",{name:"Page draft"}) as HTMLInputElement;
    input.focus();
    fireEvent.change(input,{target:{value:"Keep this draft"}});
    for (const destination of [target, "#table-portal-test-target", "#missing-table-host", undefined]) {
      view.rerender(ui(destination));
      await act(async () => {});
      const parent = destination === target ? target : destination === "#table-portal-test-target"
        ? view.container.querySelector(destination) : view.container.querySelector(".mp-table");
      expect(parent?.querySelector("input")).toBe(input);
      expect(input.value).toBe("Keep this draft");
      expect(document.activeElement).toBe(input);
    }
    expect(warn).toHaveBeenCalledWith("[Table] Pagination target not found: #missing-table-host");
    view.rerender(ui(target));
    view.unmount();
    expect(target.childElementCount).toBe(0);
  } finally {cleanup();warn.mockRestore();target.remove();}
});

it("hydrates the inline server pager and then mounts it in the resolved external host",async()=>{
  const app=document.body.appendChild(document.createElement("div"));
  const ui=<>
    <Table columns={columns} data={records} rowKey="id"
      pagination={{container:"#table-hydrated-pager", defaultPageSize:1}}
      renderPagination={({page,total})=><span>{page} / {total} shipments</span>}/>
    <div id="table-hydrated-pager"/>
  </>;
  const recover=vi.fn();
  app.innerHTML=renderToString(ui);
  expect(app.querySelector(".mp-table-pagination")?.textContent).toBe("1 / 2 shipments");
  let root:ReturnType<typeof hydrateRoot> | undefined;
  try {
    await act(async () => {root=hydrateRoot(app,ui,{onRecoverableError:recover});});
    expect(recover).not.toHaveBeenCalled();
    expect(app.querySelector("#table-hydrated-pager .mp-table-pagination")?.textContent).toBe("1 / 2 shipments");
    expect(app.querySelectorAll(".mp-table-pagination")).toHaveLength(1);
  } finally {
    await act(async () => {root?.unmount();});
    app.remove();
  }
});

it("keeps the header associations aligned with physically fixed columns in RTL",()=>{
  const view=render(<Table dir="rtl" columns={[
    {dataIndex:"first",title:"First",fixed:"left"},
    {dataIndex:"middle",title:"Middle"},
    {dataIndex:"last",title:"Last",fixed:"right"},
  ]} data={[{key:"line",first:"A",middle:"B",last:"C"}]} pagination={false}
    bordered={{headerCell:true}} stripe size="sm" loading={{loading:true}}/>);
  const cells=view.getAllByRole("cell");
  expect(cells.map(cell=>cell.textContent)).toEqual(["C","B","A"]);
  expect(cells.map(cell=>document.getElementById(cell.getAttribute("headers")!)?.textContent)).toEqual(["Last","Middle","First"]);
  const root=view.container.querySelector(".mp-table")!;
  expect(root.getAttribute("aria-busy")).toBe("true");
  expect(root.matches(".mp-table-border-header-cell.mp-table-stripe.mp-table-size-sm")).toBe(true);
});

it("expands nested rows within their root page and keeps controlled details tied to raw rows",()=>{
  const data=[{key:"east",name:"East",children:[{key:"depot",name:"Depot",expand:"Delivery hours"}]},{key:"west",name:"West"}];
  const change=vi.fn(), click=vi.fn(), expand=vi.fn();
  const table=(keys:string[])=><Table data={data} columns={[{title:"Area",dataIndex:"name"}]}
    pagination={{pageSize:1}} expandable={{title:"Details"}} expandedKeys={keys}
    onExpandedKeysChange={change} onExpand={expand} onRowClick={click}/>;
  const view=render(table([]));
  fireEvent.click(within(view.getByText("East").closest("tr")!).getByRole("button"));
  expect(change).toHaveBeenLastCalledWith(["east"]);
  expect(view.queryByText("Depot")).toBeNull();
  view.rerender(table(["east"]));
  fireEvent.click(within(view.getByText("Depot").closest("tr")!).getByRole("button"));
  expect(expand.mock.lastCall?.[1]).toBe(data[0].children![0]);
  expect(change).toHaveBeenLastCalledWith(["east","depot"]);
  view.rerender(table(["east","depot"]));
  expect(view.getByText("Delivery hours").closest("td")?.colSpan).toBe(2);
  expect(view.queryByText("West")).toBeNull();
  expect(click).not.toHaveBeenCalled();
});

it("attaches loaded children only to the requesting row and reuses them after collapse",()=>{
  const jobs:Array<(rows?:TableData[])=>void>=[];
  const loader=vi.fn((_:TableData,done:(rows?:TableData[])=>void)=>{jobs.push(done);});
  const table=(data:TableData[])=><Table data={data} loadMore={loader} columns={[{dataIndex:"name"}]}
    pagination={false}/>;
  const view=render(table([{key:"root",name:"Old"}]));
  const button=()=>view.getByRole("button");
  fireEvent.click(button());
  fireEvent.click(button());
  expect(loader).toHaveBeenCalledTimes(1);
  view.rerender(table([{key:"root",name:"New"}]));
  fireEvent.click(button());
  fireEvent.click(button());
  expect(loader).toHaveBeenCalledTimes(2);
  act(()=>{
    jobs[0]([{key:"old",name:"Obsolete",isLeaf:true}]);
    jobs[1]([{key:"new",name:"Current",isLeaf:true}]);
  });
  expect(view.queryByText("Obsolete")).toBeNull();
  expect(view.queryByText("Current")).toBeNull();
  fireEvent.click(button());
  expect(view.getByText("Current")).toBeTruthy();
  fireEvent.click(button());
  expect(view.queryByText("Current")).toBeNull();
  fireEvent.click(button());
  expect(view.getByText("Current")).toBeTruthy();
  expect(loader).toHaveBeenCalledTimes(2);
});

it("retries loading unresolved children from an already expanded row", () => {
  const jobs:Array<(rows?:TableData[])=>void>=[];
  const loader=vi.fn((_:TableData,done:(rows?:TableData[])=>void)=>{jobs.push(done);});
  const view=render(<Table data={[{key:"root",name:"Root"}]} columns={[{dataIndex:"name"}]}
    pagination={false} loadMore={loader}/>);
  const button=()=>within(view.getByText("Root").closest("tr")!).getByRole("button");
  fireEvent.click(button());
  act(()=>jobs[0]());
  expect(button().getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(button());
  expect(loader).toHaveBeenCalledTimes(2);
  expect(button().getAttribute("aria-expanded")).toBe("false");
  act(()=>jobs[1]([{key:"child",name:"Loaded child",isLeaf:true}]));
  expect(view.queryByText("Loaded child")).toBeNull();
  fireEvent.click(button());
  expect(view.getByText("Loaded child")).toBeTruthy();
  expect(loader).toHaveBeenCalledTimes(2);
});

it("orders RTL cells using configured fixed sides while preserving explicit columns and native refs", () => {
  const ref = createRef<HTMLTableCellElement>();
  Table.Th.setPropsDefaults({column: {fixed: "left"}});
  Table.Td.setPropsDefaults({column: {fixed: "right"}});
  try {
    const view = render(<TableDirection.Provider value="rtl">
      <table><Table.Tbody><Table.Tr>
        <Table.Th>Left</Table.Th>
        <Table.Td column={{}}>Center</Table.Td>
        <Table.Td ref={ref}>Right</Table.Td>
      </Table.Tr></Table.Tbody></table>
    </TableDirection.Provider>);
    const cells = Array.from(view.getByRole("row").children);
    expect(cells.map(cell => cell.textContent)).toEqual(["Right", "Center", "Left"]);
    expect(ref.current).toBe(cells[0]);
    view.unmount();
    expect(ref.current).toBeNull();
  } finally {
    Table.Th.setPropsDefaults({column: undefined});
    Table.Td.setPropsDefaults({column: undefined});
  }
});

it("refreshes a retained column declaration when its configured title changes or resets", () => {
  const children = <Table.Column title="Delivery"><Table.Column dataIndex="depot" title={undefined}/></Table.Column>;
  const data = [{key: "1", depot: "North"}];
  const sheet = () => <Table pagination={false} data={data}>{children}</Table>;
  Table.Column.setPropsDefaults({title: "Location"});
  try {
    const view = render(sheet());
    expect(view.getByText("Location")).toBeTruthy();
    Table.Column.setPropsDefaults({title: "Warehouse"});
    view.rerender(sheet());
    expect(view.queryByText("Location")).toBeNull();
    expect(view.getByText("Warehouse")).toBeTruthy();
    Table.Column.setPropsDefaults({title: undefined});
    view.rerender(sheet());
    expect(view.queryByText("Warehouse")).toBeNull();
    expect(view.getByText("Delivery")).toBeTruthy();
    expect(view.getByText("North")).toBeTruthy();
  } finally {
    Table.Column.setPropsDefaults({title: undefined});
  }
});

it("renders caller actions only on leaf data columns and keeps their activation separate from sorting", () => {
  const action = vi.fn(), sort = vi.fn(), bubble = vi.fn();
  const called = new Set<string>();
  const view = render(<div onClick={bubble}><Table pagination={false} extraColumn rowSelection={{}}
    columns={[{title:"Shipment",dataIndex:"group",children:[
      {title:"Units",dataIndex:"units",sortable:{sortDirections:["ascend","descend"]}},
      {title:"Status",dataIndex:"status"},
    ]}]} data={records} rowKey="id" onSorterChange={sort}
    renderActions={({column,dataIndex}) => {
      called.add(dataIndex);
      return dataIndex === "units" ? <button onClick={action}>Filter {column.title as string}</button> : null;
    }}/></div>);
  expect([...called].sort()).toEqual(["status","units"]);
  const filter = view.getByRole("button",{name:"Filter Units"});
  fireEvent.click(filter);
  expect(action).toHaveBeenCalledTimes(1);
  expect(bubble).not.toHaveBeenCalled();
  expect(sort).not.toHaveBeenCalled();
  const sorter = within(filter.closest("th")!).getByRole("button",{name:/^Units/});
  fireEvent.keyDown(sorter,{key:"Enter"});
  expect(sort).toHaveBeenCalledWith("units","ascend");
});

it("splits a native sticky header, syncs horizontal scroll, opens the root scrollport, and releases when disabled", () => {
  const table = (stickyHeader: boolean | number, stickyPagination: boolean | number = false) => <div style={{overflowY:"auto"}}>
    <Table stickyHeader={stickyHeader} stickyPagination={stickyPagination} columns={columns} data={records} pagination={stickyPagination !== false ? {pageSize: 1} : false}/>
  </div>;
  const view = render(table(12));
  const root = view.container.querySelector<HTMLElement>(".mp-table")!;
  const stickyHead = view.container.querySelector<HTMLElement>(".mp-table-header-sticky")!;
  const headerPanel = view.container.querySelector<HTMLElement>(".mp-table-header")!;
  const body = view.container.querySelector<HTMLElement>(".mp-table-container")!;
  expect(root.classList.contains("mp-table-scrollport-visible")).toBe(true);
  expect(stickyHead.style.top).toBe("12px");
  expect(headerPanel.querySelector("thead")!.rows.length).toBe(2);
  const firstCell = body.querySelector<HTMLTableCellElement>("tbody td")!;
  for (const id of firstCell.headers.split(" ")) {
    expect(document.getElementById(id)?.closest("table")).toBe(firstCell.closest("table"));
  }
  body.scrollLeft = 64;
  fireEvent.scroll(body);
  expect(headerPanel.scrollLeft).toBe(64);
  view.rerender(table(false, 8));
  expect(view.container.querySelector(".mp-table-header-sticky")).toBeNull();
  expect(root.classList.contains("mp-table-scrollport-visible")).toBe(true);
  expect(view.container.querySelector<HTMLElement>(".mp-table-footer-sticky")?.style.bottom).toBe("8px");
  view.rerender(table(false, false));
  expect(root.classList.contains("mp-table-scrollport-visible")).toBe(false);
  expect(view.container.querySelector(".mp-table-footer-sticky")).toBeNull();
});

it("tracks the real outer scrollport for fixed-height sticky headers and skips overflow-hidden wrappers", () => {
  const table = (stickyHeader: boolean | number) => <div data-outer="" style={{overflowY:"auto"}}>
    <div data-clip="" style={{overflowY:"hidden"}}>
      <Table height={180} stickyHeader={stickyHeader} columns={columns} data={records} pagination={false}/>
    </div>
  </div>;
  const view = render(table(12));
  const body = view.container.querySelector<HTMLElement>(".mp-table-container")!;
  const head = view.container.querySelector("thead")!;
  const outer = view.container.querySelector<HTMLElement>("[data-outer]")!;
  expect(head.rows.length).toBe(2);
  expect(head.classList.contains("mp-table-thead-sticky")).toBe(true);
  Object.defineProperty(body, "clientHeight", {value:180});
  vi.spyOn(outer,"getBoundingClientRect").mockReturnValue(new DOMRect(0,50,300,250));
  vi.spyOn(body,"getBoundingClientRect").mockReturnValue(new DOMRect(0,20,300,180));
  vi.spyOn(head,"getBoundingClientRect").mockReturnValue(new DOMRect(0,20,300,60));
  fireEvent.scroll(outer);
  expect(head.style.getPropertyValue("--mp-table-sticky-header-offset")).toBe("42px");
  view.rerender(table(false));
  expect(head.style.getPropertyValue("--mp-table-sticky-header-offset")).toBe("");
  // Fixed-height tables keep their header pinned at the top of the internal viewport even when stickyHeader is false.
  expect(head.classList.contains("mp-table-thead-sticky")).toBe(true);
});

it("uses the caller's operation columns across grouped headers, rows and summaries", () => {
  const action = vi.fn();
  const view = render(<Table columns={columns} data={records} rowKey="id" rowSelection={{}} expandable={{}}
    draggable={{type:"handle",title:"Move"}} pagination={false} summary components={{operations:({selection,expand,dragHandle})=>{
      expect(expand?.name).toBe("expand");
      return [{...selection!,title:()=><strong>Choose</strong>},
        {name:"inspect",title:"Inspect",width:80,render:record=><button onClick={()=>action(record)}>View {record.id}</button>},
        dragHandle!];
    }}}/>);
  const head = view.container.querySelector("thead tr")!;
  const row = view.getByText("North").closest("tr")!;
  const summary = view.container.querySelector(".mp-table-tr-summary")!;
  const names = (el: Element) => [...el.querySelectorAll("[data-operation-key]")].map(cell=>cell.getAttribute("data-operation-key"));
  for (const el of [head,row,summary]) expect(names(el)).toEqual(["selection-checkbox","inspect","drag-handle"]);
  expect(head.querySelector("strong")?.textContent).toBe("Choose");
  const header = head.querySelector('[data-operation-key="inspect"]')!;
  const cell = row.querySelector('[data-operation-key="inspect"]')!;
  expect(cell.getAttribute("headers")).toBe(header.id);
  expect(summary.querySelector('[data-operation-key="inspect"]')?.textContent).toBe("");
  fireEvent.click(within(row).getByRole("button",{name:"View 0"}));
  expect(action.mock.calls[0][0]).toBe(records[0]);
});

it("accepts the reserved row-number option without inserting a column or forwarding it to the DOM", () => {
  expect(tableProps.rowNumber.type).toEqual([Boolean, Object]);
  expect(tableProps.filterIconAlignLeft.default).toBe(false);
  const view = render(<Table rowNumber={{ start: 10 }} filterIconAlignLeft data={records}
    columns={columns} rowKey="id" pagination={false}/>);
  expect(view.container.querySelector("[rownumber], [filtericonalignleft]")).toBeNull();
  expect(within(view.getByText("North").closest("tr")!).getAllByRole("cell")).toHaveLength(3);
});

it("resizes the built-in pager by keyboard while retaining the first visible record", () => {
  const page = vi.fn();
  const size = vi.fn();
  const rows = Array.from({ length: 12 }, (_, i) => ({ key: String(i), parcel: "Parcel " + (i + 1) }));
  const view = render(<Table data={rows} columns={[{ title: "Parcel", dataIndex: "parcel" }]}
    pagination={{ defaultValue: 5, defaultPageSize: 1, showPageSize: true, pageSizeOptions: [1, 2, 2, 4],
      onChange: page, onPageSizeChange: size }} />);
  const visible = () => view.getAllByRole("cell").map(cell => cell.textContent);
  expect(visible()).toEqual(["Parcel 5"]);
  const select = view.getByRole("combobox");
  for (let press = 0; press < 4; press++) fireEvent.keyDown(select, { key: "ArrowDown" });
  fireEvent.keyDown(select, { key: "Enter" });
  expect(visible()).toEqual(["Parcel 5", "Parcel 6", "Parcel 7", "Parcel 8"]);
  expect(page.mock.calls).toEqual([[2]]);
  expect(size.mock.calls).toEqual([[4]]);
});

it.each(["size first", "page first", "controlled"] as const)("keeps built-in pagination and table rows aligned (%s)", mode => {
  const events: string[] = [];
  const records = Array.from({ length: 105 }, (_, index) => ({ key: String(index), label: "Parcel " + (index + 1) }));
  const view = render(<Table data={records} columns={[{ dataIndex: "label", title: "Parcel" }]}
    pagination={{ showPageSize: true, pageSizeOptions: [10, 20], responsive: false, defaultValue: 4,
      ...(mode === "controlled" && { modelValue: 4, pageSize: 10 }),
      onChange: page => events.push("page-" + page),
      onPageSizeChange: size => events.push("size-" + size),
    }} />);
  const last = view.getByRole("button", { name: /11/ });
  fireEvent.keyDown(view.getByRole("combobox"), { key: "ArrowDown" });
  const size = view.getByRole("option", { name: /20/ });
  act(() => {
    if (mode !== "page first") size.click();
    last.click();
    if (mode === "page first") size.click();
  });
  expect(events).toEqual({
    "size first": ["size-20", "page-6"],
    "page first": ["page-11", "size-20", "page-6"],
    controlled: ["size-20", "page-11"],
  }[mode]);
  const first = mode === "controlled" ? 31 : 101;
  const count = mode === "controlled" ? 10 : 5;
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(
    Array.from({ length: count }, (_, index) => "Parcel " + (first + index)),
  );
  expect(view.getByRole("button", { current: "page" }).textContent).toBe(mode === "controlled" ? "4" : "6");
});

it("jumps table rows using the page size accepted by its built-in pager", () => {
  const events: string[] = [];
  const records = Array.from({ length: 105 }, (_, index) => ({ key: String(index), label: "Parcel " + (index + 1) }));
  const view = render(<Table data={records} columns={[{ dataIndex: "label", title: "Parcel" }]}
    pagination={{ showPageSize: true, showJumper: true, responsive: false, pageSizeOptions: [10, 50],
      defaultValue: 2, defaultPageSize: 50,
      onChange: page => events.push("page-" + page),
      onPageSizeChange: size => events.push("size-" + size),
    }} />);
  const input = view.getByRole("textbox", { name: "前往" }) as HTMLInputElement;
  fireEvent.keyDown(view.getByRole("combobox"), { key: "ArrowDown" });
  const size = view.getByRole("option", { name: /10/ });
  fireEvent.change(input, { target: { value: "9" } });
  act(() => {
    size.click();
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(events).toEqual(["size-10", "page-9"]);
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(
    Array.from({ length: 10 }, (_, index) => "Parcel " + (81 + index)),
  );
  expect(input.value).toBe("9");
});

it.each([false, true])("carries onlyCurrent selection into actions on the accepted page (controlled=%s)", controlled => {
  const ref = createRef<TableInstance>();
  const change = vi.fn(), update = vi.fn();
  const view = render(<Table ref={ref} columns={[{ dataIndex: "name", title: "Name" }]}
    data={[
      { key: "a", name: "First" }, { key: "b", name: "Second" },
      { key: "c", name: "Third" }, { key: "d", name: "Fourth" },
    ]}
    pagination={controlled ? { modelValue: 1, pageSize: 2 } : { defaultPageSize: 2 }}
    rowSelection={{ onlyCurrent: true, showCheckedAll: true }} defaultSelectedKeys={["a"]}
    onSelectionChange={change} onSelectedKeysChange={update}
    renderPagination={scope => <button onClick={() => {
      scope.onChange(2);
      ref.current!.selectAll();
      ref.current!.select(controlled ? "b" : "d", false);
    }}>Select after page request</button>} />);
  fireEvent.click(view.getByRole("button", { name: "Select after page request" }));

  const expected = controlled ? [["a", "b"], ["a"]] : [[], ["c", "d"], ["c"]];
  expect(change.mock.calls.map(([keys]) => keys)).toEqual(expected);
  expect(update.mock.calls.map(([keys]) => keys)).toEqual(expected);
  expect(view.getAllByRole("cell").map(cell => cell.textContent).filter(Boolean))
    .toEqual(controlled ? ["First", "Second"] : ["Third", "Fourth"]);
  const checked = view.getAllByRole("checkbox").slice(1).map(node => (node as HTMLInputElement).checked);
  expect(checked).toEqual([true, false]);
});

it.each([true, false])("clears the previous page before proposing controlled selection (accepted=%s)", accept => {
  const data = [
    { key: "a", name: "First" }, { key: "b", name: "Second" },
    { key: "c", name: "Third" }, { key: "d", name: "Fourth", disabled: true },
  ];
  const ref = createRef<TableInstance>();
  const change = vi.fn();
  const update = vi.fn();

  function Fixture() {
    const [keys, setKeys] = useState<TableRowKey[]>(["a"]);
    return <Table ref={ref} data={data} columns={[{ dataIndex: "name" }]}
      pagination={{ defaultPageSize: 2 }} rowSelection={{ onlyCurrent: true }}
      selectedKeys={keys}
      onSelectionChange={change}
      onSelectedKeysChange={next => {
        update(next);
        if (accept) setKeys(next);
      }}
      renderPagination={scope => <button onClick={() => {
        scope.onChange(2);
        ref.current!.selectAll();
      }}>Select the next page</button>} />;
  }

  const view = render(<Fixture />);
  fireEvent.click(view.getByRole("button", { name: "Select the next page" }));
  expect(change.mock.calls).toEqual([[[]], [["c"]]]);
  expect(update.mock.calls).toEqual(change.mock.calls);
  const third = view.getByText("Third").closest("tr")!;
  const checkbox = within(third).getByRole("checkbox") as HTMLInputElement;
  expect(checkbox.checked).toBe(accept);

  act(() => ref.current!.select("c"));
  expect(update).toHaveBeenLastCalledWith(accept ? ["c"] : ["a", "c"]);
});

it("keeps the row selection independent of callback payload edits", () => {
  const ref = createRef<TableInstance>();
  const events: [string, unknown[]][] = [];
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    rowSelection={{}} pagination={false}
    onSelect={keys => {
      events.push(["select", [...keys]]);
      keys.splice(0, keys.length, "scratch");
    }}
    onSelectionChange={keys => {
      events.push(["change", [...keys]]);
      keys.push("temporary");
    }}
    onSelectedKeysChange={keys => {
      events.push(["update", [...keys]]);
      keys.length = 0;
    }} />);
  const boxes = view.getAllByRole("checkbox").map(node => node as HTMLInputElement);
  fireEvent.click(boxes[0]);
  expect(boxes.map(box => box.checked)).toEqual([true, false]);
  act(() => ref.current!.select("b"));
  expect(events).toEqual([
    ["select", ["a"]], ["change", ["a"]], ["update", ["a"]],
    ["change", ["a", "b"]], ["update", ["a", "b"]],
  ]);
  expect(boxes.map(box => box.checked)).toEqual([true, true]);
});

it.each([false, true])("captures default row keys at initialization (nested defaults=%s)", nested => {
  const initial = ["a"];
  const update = vi.fn(), ref = createRef<TableInstance>();
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    rowSelection={nested ? { defaultSelectedRowKeys: initial } : {}}
    defaultSelectedKeys={nested ? undefined : initial} onSelectedKeysChange={update} />);
  const boxes = view.getAllByRole("checkbox").map(node => node as HTMLInputElement);
  initial.splice(0, initial.length, "external");
  act(() => ref.current!.select("b"));
  expect(update).toHaveBeenCalledExactlyOnceWith(["a", "b"]);
  expect(boxes.map(box => box.checked)).toEqual([true, true]);
});

it.each([false, true])("keeps expanded rows independent of default and callback array edits (nested defaults=%s)", nested => {
  const initial = ["a"];
  const events: [string, unknown[]][] = [];
  const ref = createRef<TableInstance>();
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    pagination={false} defaultExpandedKeys={nested ? undefined : initial}
    expandable={{ defaultExpandedRowKeys: nested ? initial : undefined, expandedRowRender: row => "Details " + row.key }}
    onExpandedChange={keys => {
      events.push(["change", [...keys]]);
      keys.unshift("scratch");
    }}
    onExpandedKeysChange={keys => {
      events.push(["update", [...keys]]);
      keys.length = 0;
    }} />);
  expect(view.getByText("Details a")).toBeTruthy();
  initial.splice(0, initial.length, "external");
  act(() => ref.current!.expand("b"));
  expect(view.getByText("Details a")).toBeTruthy();
  expect(view.getByText("Details b")).toBeTruthy();
  act(() => ref.current!.expand("a", false));
  expect(view.queryByText("Details a")).toBeNull();
  expect(view.getByText("Details b")).toBeTruthy();
  expect(events).toEqual([
    ["change", ["a", "b"]], ["update", ["a", "b"]],
    ["change", ["b"]], ["update", ["b"]],
  ]);
});
