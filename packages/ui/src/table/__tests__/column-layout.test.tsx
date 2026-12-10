import {act, cleanup, render} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {Table} from "../Table";
import type {TableColumnData} from "../types";

afterEach(()=>{cleanup(); vi.restoreAllMocks();});
const columns:TableColumnData[]=[
  {title:"Area",dataIndex:"area",width:100,fixed:"left"},
  {title:"Depot",dataIndex:"depot",minWidth:60,fixed:"left"},
  {title:"Notes",dataIndex:"notes",minWidth:140},
];
const data=[{key:"A",area:"East",depot:"North",notes:"Open"}];

it("redistributes available width after resize and reserves the selection column",()=>{
  let width=540;
  vi.spyOn(HTMLElement.prototype,"clientWidth","get").mockImplementation(function(this:HTMLElement) {
    return this.classList.contains("mp-table-container") ? width : 0;
  });
  const grid=(fit:boolean)=><Table data={data} columns={columns} pagination={false} rowSelection={{}} fit={fit}/>;
  const view=render(grid(true));
  const sizes=()=>[...view.container.querySelectorAll("col")].map(col=>col.style.width);
  expect(sizes()).toEqual(["40px","100px","120px","280px"]);
  expect(view.getByText("North").closest("td")?.style.left).toBe("140px");
  view.rerender(grid(false));
  expect(sizes()).toEqual(["40px","166px","100px","234px"]);
  expect(view.getByText("North").closest("td")?.style.left).toBe("206px");
  width=240;
  act(()=>window.dispatchEvent(new Event("resize")));
  expect(sizes()).toEqual(["40px","100px","60px","140px"]);
  expect(view.getByRole("table").style.width).toBe("340px");
  expect(view.getByRole("table").parentElement?.tabIndex).toBe(0);
  expect(view.getByRole("table").parentElement?.hasAttribute("data-tabs-no-swipe")).toBe(true);
  width=540;
  act(()=>window.dispatchEvent(new Event("resize")));
  expect(view.getByRole("table").parentElement?.hasAttribute("data-tabs-no-swipe")).toBe(false);
  expect(columns[0]._realWidth).toBeUndefined();
});

it("uses measured operation and leaf widths for auto layout, then clears them in fixed layout",()=>{
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement) {
    const width=this.dataset.operationKey ? 51 : this.dataset.columnKey==="area" ? 133 : 80;
    return DOMRect.fromRect({width,height:24});
  });
  const grid=(maxHeight?:number,showHeader=true)=><Table tableLayout="auto" maxHeight={maxHeight}
    showHeader={showHeader} data={data} columns={columns} pagination={false} rowSelection={{}}/>;
  const view=render(grid());
  expect(view.container.querySelector("col")).toBeNull();
  expect(view.getByRole("columnheader",{name:"Depot"}).style.left).toBe("184px");
  view.rerender(grid(undefined,false));
  expect(view.getByText("North").closest("td")?.style.left).toBe("184px");
  view.rerender(grid(240));
  expect(view.getByRole("table").style.tableLayout).toBe("fixed");
  expect(view.getByRole("columnheader",{name:"Depot"}).style.left).toBe("140px");
});

it("fits a shrink-wrapped table inside an ancestor's padded content and releases the cap",()=>{
  let parentWidth=260;
  vi.spyOn(HTMLElement.prototype,"offsetWidth","get").mockImplementation(function(this:HTMLElement) {
    return this.classList.contains("mp-table") ? 400 : 0;
  });
  vi.spyOn(HTMLElement.prototype,"clientWidth","get").mockImplementation(function(this:HTMLElement) {
    if (this.dataset.panel) return parentWidth;
    if (this.classList.contains("mp-table-container")) {
      const root=this.closest<HTMLElement>(".mp-table")!;
      return root.hasAttribute("data-constrained-width") ?
        parseFloat(root.style.getPropertyValue("--mp-table-ancestor-width"))-2 : 398;
    }
    return 0;
  });
  const view=render(<section data-panel="orders" style={{paddingInline:12,paddingLeft:12,paddingRight:12}}>
    <div style={{width:"max-content"}}><Table style={{maxWidth:400}} columns={columns} data={data} pagination={false}/></div>
  </section>);
  const root=view.container.querySelector<HTMLElement>(".mp-table")!;
  expect(root.style.getPropertyValue("--mp-table-ancestor-width")).toBe("236px");
  expect(root.style.maxWidth).toBe("400px");
  expect(view.getByRole("table").style.width).toBe("300px");
  parentWidth=480;
  act(()=>window.dispatchEvent(new Event("resize")));
  expect(root.hasAttribute("data-constrained-width")).toBe(false);
  expect(root.style.maxWidth).toBe("400px");
  expect(view.getByRole("table").style.width).toBe("398px");
});
