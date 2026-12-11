import {cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Table} from "../Table";
afterEach(cleanup);
const data=Array.from({length:100},(_,i)=>({key:String(i),name:"Depot "+i}));
const virtual={height:60, estimatedSize:30, fixedSize:true, buffer:0};
const columns=[{title:"Location",children:[{title:"Depot",dataIndex:"name"}]}];
it("windows native rows and retains source indexes, complete header associations and selection",()=>{
  const view=render(<Table data={data} pagination={false} columns={columns} rowSelection={{}}
    virtualListProps={virtual} renderCell={({record,rowIndex})=>record.name+" / "+rowIndex}/>);
  const region=view.getByRole("region");
  const mounted=()=>region.querySelectorAll("tr[data-row-key]");
  expect(mounted().length).toBe(2);
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("102");
  fireEvent.scroll(region,{target:{scrollTop:1500}});
  const first=mounted()[0];
  expect(first.getAttribute("aria-rowindex")).toBe("53");
  const cell=within(first as HTMLElement).getByText("Depot 50 / 50").closest("td")!;
  expect(cell.headers.split(" ").map(id=>document.getElementById(id)?.textContent)).toEqual(["Location","Depot"]);
  fireEvent.click(within(first as HTMLElement).getByRole("checkbox"));
  fireEvent.scroll(region,{target:{scrollTop:0}});
  fireEvent.scroll(region,{target:{scrollTop:1500}});
  expect((within(mounted()[0] as HTMLElement).getByRole("checkbox") as HTMLInputElement).checked).toBe(true);
});
it("includes nested children and detail rows in absolute row positions",()=>{
  const rows=[{...data[0],children:[{key:"child",name:"Child",expand:"Schedule"}]},...data.slice(1)];
  const view=render(<Table data={rows} columns={columns} pagination={false} expandable={{}}
    defaultExpandedKeys={["0","child"]} virtualListProps={virtual}/>);
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("104");
  expect(view.getByText("Child").closest("tr")?.getAttribute("aria-rowindex")).toBe("4");
  expect(view.getByText("Schedule").closest("tr")?.getAttribute("aria-rowindex")).toBe("5");
  expect(view.getByText("Depot 1").closest("tr")?.getAttribute("aria-rowindex")).toBe("6");
});
it("does not invoke offscreen conditional detail renderers to calculate a row count",()=>{
  const details=vi.fn(()=>"Details");
  const rows=data.map((row,i)=>i===0 ? {...row,expand:details} : row);
  const view=render(<Table data={rows} columns={columns} pagination={false}
    defaultExpandedKeys={["0"]} virtualListProps={virtual}/>);
  details.mockClear();
  fireEvent.scroll(view.getByRole("region"),{target:{scrollTop:1500}});
  expect(details).not.toHaveBeenCalled();
  expect(view.getByRole("table").getAttribute("aria-rowcount")).toBe("-1");
});

it("uses measured group heights when locating the next window and renders a full page below threshold",()=>{
  const box=vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement) {
    return DOMRect.fromRect({height:this.tagName==="TBODY" && this.dataset.virtualIndex==="0" ? 120 : 30});
  });
  try {
    const grid=(threshold:number)=><Table data={data} columns={columns} pagination={false}
      virtualListProps={{height:90,estimatedSize:30,buffer:0,threshold}}/>;
    const view=render(grid(0));
    const region=view.getByRole("region");
    fireEvent.scroll(region,{target:{scrollTop:165}});
    const first=region.querySelector("tbody[data-virtual-index]")!;
    expect(first.getAttribute("data-virtual-index")).toBe("1");
    view.rerender(grid(100));
    expect(region.querySelectorAll("tr[data-row-key]")).toHaveLength(100);
  } finally {box.mockRestore();}
});

it("uses a single keyboard-accessible viewport for native, custom and virtual scrolling",()=>{
  const table=(scrollbar:boolean | {type:"track";outerClass:string}, windowed:boolean)=>
    <Table scrollbar={scrollbar} virtualListProps={windowed ? virtual : undefined}
      stickyHeader pagination={false} columns={columns} data={data}/>;
  const view=render(table(false,false));
  expect(view.getByRole("region").closest(".mp-scrollbar")).toBeNull();
  view.rerender(table(true,false));
  expect(view.getByRole("region").parentElement?.classList.contains("mp-scrollbar-type-embed")).toBe(true);
  view.rerender(table({type:"track",outerClass:"depot-scrollbar"},true));
  const region=view.getByRole("region");
  expect(region.parentElement?.matches(".depot-scrollbar.mp-scrollbar-type-track")).toBe(true);
  expect(region.tabIndex).toBe(0);
  expect(region.classList.contains("mp-scrollbar-container")).toBe(true);
  fireEvent.scroll(region,{target:{scrollTop:1500}});
  expect(within(region).getByText("Depot 50")).toBeTruthy();
  view.rerender(table(false,true));
  expect(view.getByRole("region").closest(".mp-scrollbar")).toBeNull();
  expect(view.getByText("Depot 0")).toBeTruthy();
});
