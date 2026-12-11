import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,onTestFinished,vi} from "vitest";
import {Table,type TableData} from "..";

afterEach(cleanup);

it("recalculates virtual row positions only for the current child load", () => {
  const jobs: ((children?: TableData[]) => void)[] = [];
  const loadMore = vi.fn((_record: TableData, done: (children?: TableData[]) => void) => {
    jobs.push(done);
  });
  const original = { key: "branch", name: "Original branch" };
  const replacement = { key: "branch", name: "Current branch" };
  const last = { key: "last", name: "Last row", isLeaf: true };
  const columns = [{ title: "Name", dataIndex: "name" }];
  const virtualListProps = { height: 150, estimatedSize: 30, fixedSize: true, buffer: 0 };
  const draw = (branch: TableData, expanded: boolean) => (
    <Table data={[branch, last]} columns={columns} pagination={false}
      expandedKeys={expanded ? ["branch"] : []} loadMore={loadMore} virtualListProps={virtualListProps} />
  );
  const view = render(draw(original, false));
  const table = () => view.getByRole("table");
  const rowFor = (name: string) => view.getByText(name).closest("tr")!;
  const positions = () => [...table().querySelectorAll("tbody tr[aria-rowindex]")].map(row => row.getAttribute("aria-rowindex"));
  expect(table().getAttribute("aria-rowcount")).toBe("3");
  expect(positions()).toEqual(["2", "3"]);

  fireEvent.click(within(rowFor(original.name)).getByRole("button"));
  view.rerender(draw(replacement, true));
  fireEvent.click(within(rowFor(replacement.name)).getByRole("button"));
  expect(jobs).toHaveLength(2);
  act(() => jobs[0]([{ key: "obsolete", name: "Obsolete child", isLeaf: true }]));
  expect(view.queryByText("Obsolete child")).toBeNull();
  expect(table().getAttribute("aria-rowcount")).toBe("3");
  expect(positions()).toEqual(["2", "3"]);

  act(() => jobs[1]([{ key: "child", name: "Current child", isLeaf: true }]));
  expect(table().getAttribute("aria-rowcount")).toBe("4");
  expect(rowFor("Current child").getAttribute("aria-rowindex")).toBe("3");
  expect(rowFor(last.name).getAttribute("aria-rowindex")).toBe("4");

  view.rerender(draw(replacement, false));
  expect(view.queryByText("Current child")).toBeNull();
  expect(table().getAttribute("aria-rowcount")).toBe("3");
  expect(rowFor(last.name).getAttribute("aria-rowindex")).toBe("3");
  fireEvent.click(within(rowFor(replacement.name)).getByRole("button"));
  view.rerender(draw(replacement, true));
  expect(table().getAttribute("aria-rowcount")).toBe("4");
  expect(rowFor("Current child").getAttribute("aria-rowindex")).toBe("3");
  expect(loadMore).toHaveBeenCalledTimes(2);
});

it("retires a nested request when its ancestor collapses and starts a fresh one after reopening", () => {
  const jobs: ((children?: TableData[]) => void)[] = [];
  const loadMore = vi.fn((_record: TableData, done: (children?: TableData[]) => void) => {
    jobs.push(done);
  });
  const nested = { key: "nested", name: "Nested branch" };
  const data = [{ key: "root", name: "Root branch", children: [nested] }];
  const columns = [{ title: "Name", dataIndex: "name" }];
  const draw = (expandedKeys: string[]) => (
    <Table data={data} columns={columns} pagination={false} expandedKeys={expandedKeys}
      loadMore={loadMore} virtualListProps={{ height: 150, estimatedSize: 30 }} />
  );
  const view = render(draw(["root", "nested"]));
  const expander = () => within(view.getByText("Nested branch").closest("tr")!).getByRole("button");
  fireEvent.click(expander());
  expect(jobs).toHaveLength(1);
  view.rerender(draw(["nested"]));
  expect(view.queryByText("Nested branch")).toBeNull();
  act(() => jobs[0]([{ key: "stale", name: "Stale child", isLeaf: true }]));
  view.rerender(draw(["root", "nested"]));
  expect(view.queryByText("Stale child")).toBeNull();
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("3");

  fireEvent.click(expander());
  expect(jobs).toHaveLength(2);
  act(() => jobs[1]([{ key: "fresh", name: "Fresh child", isLeaf: true }]));
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("4");
  expect(view.getByText("Fresh child").closest("tr")?.getAttribute("aria-rowindex")).toBe("4");
  expect(loadMore.mock.calls.map(([record]) => record)).toEqual([nested, nested]);
});

it.each(["throw","reject"] as const)("reports a child loader %s in the owning window and permits retry",async failure=>{
  const frame=document.body.appendChild(document.createElement("iframe"));
  const owner=frame.contentDocument!,view=frame.contentWindow!;
  const report=vi.fn(),mainError=vi.fn((event:ErrorEvent)=>event.preventDefault());
  Object.defineProperty(view,"reportError",{configurable:true,value:report});
  window.addEventListener("error",mainError);
  onTestFinished(()=>{window.removeEventListener("error",mainError);frame.remove();});
  const cause=new Error("Child service failed");
  const loadMore=vi.fn((_record:TableData,done:(children?:TableData[])=>void)=>{
    if(loadMore.mock.calls.length===1) {
      if(failure==="throw")throw cause;
      return Promise.reject(cause);
    }
    done([{key:"child",name:"Loaded child",isLeaf:true}]);
  });
  const table=render(<Table data={[{key:"branch",name:"Branch"}]} columns={[{dataIndex:"name"}]}
    loadMore={loadMore} pagination={false}/>,{container:owner.body.appendChild(owner.createElement("div"))});
  onTestFinished(()=>table.unmount());
  const expander=()=>within(table.getByText("Branch").closest("tr")!).getByRole("button");
  await act(async()=>fireEvent.click(expander()));
  expect(report).toHaveBeenCalledExactlyOnceWith(cause);
  expect(mainError).not.toHaveBeenCalled();
  fireEvent.click(expander());
  expect(loadMore).toHaveBeenCalledTimes(2);
  expect(table.queryByText("Loaded child")).toBeNull();
  fireEvent.click(expander());
  expect(table.getByText("Loaded child")).toBeTruthy();
});

it.each(["record","loader"] as const)("retires the old child request after replacing its %s",replacement=>{
  const jobs:((children?:TableData[])=>void)[]=[];
  const load=(_record:TableData,done:typeof jobs[number])=>{jobs.push(done);};
  const first=vi.fn(load),second=vi.fn(load);
  const old={key:"branch",name:"Branch"};
  const next=replacement==="record" ? {...old} : old;
  const columns=[{dataIndex:"name"}];
  const draw=(current:boolean)=><Table data={[current ? next : old]} columns={columns} pagination={false}
    loadMore={current && replacement==="loader" ? second : first}/>;
  const table=render(draw(false));
  const expander=()=>within(table.getByText("Branch").closest("tr")!).getByRole("button");
  fireEvent.click(expander());
  table.rerender(draw(true));
  fireEvent.click(expander());
  expect(jobs).toHaveLength(2);
  act(()=>{
    jobs[0]([{key:"obsolete",name:"Obsolete child",isLeaf:true}]);
    jobs[1]([{key:"fresh",name:"Fresh child",isLeaf:true}]);
    jobs[1]([{key:"duplicate",name:"Duplicate child",isLeaf:true}]);
  });
  fireEvent.click(expander());
  expect(table.getByText("Fresh child")).toBeTruthy();
  expect(table.queryByText("Obsolete child")).toBeNull();
  expect(table.queryByText("Duplicate child")).toBeNull();
  expect(jobs).toHaveLength(2);
});
