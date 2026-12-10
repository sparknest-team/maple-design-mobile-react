import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Activity, createRef } from "react";
import { Table, type TableInstance } from "../index";
import type { TableDataWithRaw } from "../types";

afterEach(cleanup);

it.each(["drag configuration", "Activity suspension", "source replacement", "target replacement"] as const)(
  "does not resume a preexisting drag after %s",
  interruption => {
    const change = vi.fn();
    const records = ["First", "Second", "Third"].map(name => ({ key: name, name }));
    const columns = [{ title: "Name", dataIndex: "name" }];
    const replacement = interruption === "source replacement" ? 0 : interruption === "target replacement" ? 2 : -1;
    const updated = records.map((row, index) => index === replacement ? { ...row } : row);
    const draw = (interrupted: boolean) => (
      <Activity mode={interrupted && interruption === "Activity suspension" ? "hidden" : "visible"}>
        <Table data={interrupted ? updated : records}
          columns={columns} draggable={interrupted && interruption === "drag configuration" ? undefined : {}}
          pagination={false} onChange={change} />
      </Activity>
    );
    const view = render(draw(false));
    const row = (name: string) => view.getByText(name).closest("tr")!;
    const order = () => Array.from(view.container.querySelectorAll("tbody tr"), row => row.textContent);
    fireEvent.dragStart(row("First"));
    fireEvent.dragEnter(row("Third"));
    expect(order()).toEqual(["Second", "Third", "First"]);

    view.rerender(draw(true));
    view.rerender(draw(false));
    expect(order()).toEqual(["First", "Second", "Third"]);
    fireEvent.drop(row("Third"));
    expect(change).not.toHaveBeenCalled();

    fireEvent.dragStart(row("First"));
    fireEvent.dragEnter(row("Third"));
    fireEvent.drop(row("Third"));
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.lastCall?.[0]).toEqual([records[1], records[2], records[0]]);
    expect(change.mock.lastCall?.[1]).toMatchObject({ type: "drag", dragTarget: records[0] });
  },
);
const columns = [{title:"Depot",dataIndex:"name"}];
const data = ["North","East","West","South"].map(name=>({key:name,name}));

it("previews a move on page two and reports both the page and full order without mutating the owner", () => {
  const change = vi.fn();
  const view = render(<Table data={data} columns={columns} draggable={{}} onChange={change}
    pagination={{modelValue:2,pageSize:2}}/>);
  const source=view.getByText("West").closest("tr")!, target=view.getByText("South").closest("tr")!;
  fireEvent.dragStart(source);
  fireEvent.dragEnter(target);
  expect(target.nextElementSibling).toBe(source);
  expect(change).not.toHaveBeenCalled();
  fireEvent.drop(target);
  expect(change).toHaveBeenCalledOnce();
  const [page, extra, sorted] = change.mock.calls[0];
  expect(page).toEqual([data[3],data[2]]);
  expect(extra).toMatchObject({type:"drag",page:2,pageSize:2});
  expect(extra.dragTarget).toBe(data[2]);
  expect(sorted.map((r:{key:string})=>r.key)).toEqual(["North","East","South","West"]);
  expect(source.nextElementSibling).toBe(target);
});

it("starts only from handles, excludes dragged descendants, and cancels on a mode change", () => {
  const change=vi.fn(), parent={key:"p",name:"Parent",children:data.slice(0,2)};
  const table=(handle:boolean)=><Table data={[parent,...data.slice(2)]} columns={columns} defaultExpandAllRows
    pagination={false} draggable={handle ? {type:"handle",title:"Move",width:56} : {}} onChange={change}/>;
  const view=render(table(true));
  const source=view.getByText("Parent").closest("tr")!, target=view.getByText("South").closest("tr")!;
  const handle=source.querySelector("td[data-operation-key=drag-handle]")!;
  expect(source.draggable).toBe(false);
  expect(handle.getAttribute("draggable")).toBe("true");
  expect(view.getByRole("columnheader",{name:"Move"}).getAttribute("id")).toBe(handle.getAttribute("headers"));
  fireEvent.dragStart(handle);
  expect(view.getByText("North").closest("tr")!.querySelector("td")!.draggable).toBe(false);
  fireEvent.dragEnter(target);
  view.rerender(table(false));
  fireEvent.drop(target);
  expect(change).not.toHaveBeenCalled();
  expect(source.draggable).toBe(true);
  expect(source.querySelector("[data-operation-key=drag-handle]")).toBeNull();
});

it("reports the live drag preview when the page size changes in the same event", () => {
  const rows = ["North", "East", "West", "South"].map(name => ({ key: name, name }));
  const change = vi.fn();
  const view = render(<Table data={rows} columns={[{ dataIndex: "name" }]} draggable={{}}
    pagination={{ defaultPageSize: 3 }} onChange={change}
    renderPagination={scope => <button onClick={() => scope.onPageSizeChange(2)}>Two per page</button>} />);
  const source = view.getByText("North").closest("tr")!;
  const target = view.getByText("West").closest("tr")!;
  act(() => {
    fireEvent.dragStart(source);
    fireEvent.dragEnter(target);
    fireEvent.click(view.getByRole("button", { name: "Two per page" }));
  });
  expect([...view.container.querySelectorAll("tbody td")].map(cell => cell.textContent)).toEqual(["East", "West"]);
  expect(change).toHaveBeenCalledOnce();
  const [current, extra, sorted] = change.mock.calls[0];
  expect(current).toEqual([rows[1], rows[2]]);
  expect(extra).toMatchObject({ type: "pagination", page: 1, pageSize: 2 });
  expect(sorted.map((row: TableDataWithRaw) => row.key)).toEqual(["East", "West", "North", "South"]);

  fireEvent.drop(target);
  expect(change).toHaveBeenCalledTimes(2);
  expect(change.mock.lastCall?.[0]).toEqual([rows[1], rows[2]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "drag", page: 1, pageSize: 2, dragTarget: rows[0] });
});

it("does not publish an unchanged order when a row is dropped across sibling lists", () => {
  const rows = [
    { key: "group", name: "Group", children: [{ key: "inside", name: "Inside" }] },
    { key: "outside", name: "Outside" },
  ];
  const change = vi.fn();
  const view = render(<Table data={rows} columns={[{ dataIndex: "name" }]} draggable={{}}
    defaultExpandAllRows pagination={false} onChange={change} />);
  const source = view.getByText("Inside").closest("tr")!;
  const target = view.getByText("Outside").closest("tr")!;
  fireEvent.dragStart(source);
  fireEvent.dragEnter(target);
  fireEvent.drop(target);
  expect(change).not.toHaveBeenCalled();
});

it("cancels a drop when a filter removes its target before the batch commits", () => {
  const api = createRef<TableInstance>();
  const rows = [
    { key: "first", name: "First", status: "active" },
    { key: "second", name: "Second", status: "inactive" },
    { key: "third", name: "Third", status: "active" },
  ];
  const change = vi.fn();
  const view = render(<Table ref={api} data={rows} columns={[
    { dataIndex: "name" },
    { dataIndex: "status", filterable: { defaultFilteredValue: ["active"], filter: (values, row) => values.includes(row.status) } },
  ]} draggable={{}} pagination={false} onChange={change} />);
  act(() => api.current?.clearFilters());
  change.mockClear();
  const source = view.getByText("First").closest("tr")!;
  const target = view.getByText("Second").closest("tr")!;
  act(() => {
    fireEvent.dragStart(source);
    fireEvent.dragEnter(target);
    api.current?.resetFilters();
    fireEvent.drop(target);
  });
  expect(change).toHaveBeenCalledOnce();
  expect(change.mock.lastCall?.[0]).toEqual([rows[0], rows[2]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "filter", filters: { status: ["active"] } });
  expect(view.queryByText("Second")).toBeNull();
});
