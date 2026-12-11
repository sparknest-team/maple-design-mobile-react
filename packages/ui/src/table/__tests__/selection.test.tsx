import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Table,type TableInstance} from "../index";
afterEach(cleanup);
const data=[{id:0,label:"North"},{id:"locked",label:"Locked",disabled:true},{id:"0",label:"South"}];
const columns=[{dataIndex:"label",title:"Depot"}];

it("selects only enabled rows on the current page while preserving earlier pages and row key types",()=>{
  const calls:string[]=[];
  const change=vi.fn();
  const row=vi.fn();
  const view=render(<Table rowKey="id" data={data} columns={columns} rowSelection={{showCheckedAll:true}}
    pagination={{defaultPageSize:2}} renderPagination={({onChange})=><button onClick={()=>onChange(2)}>Next</button>}
    onRowClick={row} onSelectAll={()=>calls.push("all")} onSelectionChange={keys=>{calls.push("change"); change(keys);}}
    onSelectedKeysChange={()=>calls.push("update")}/>);
  fireEvent.click(view.getByRole("checkbox",{name:"全选"}));
  expect(change).toHaveBeenLastCalledWith([0]);
  expect(calls).toEqual(["all","change","update"]);
  expect((view.getByRole("checkbox",{name:"选择行 locked"}) as HTMLInputElement).disabled).toBe(true);
  fireEvent.click(view.getByText("Next"));
  fireEvent.click(view.getByRole("checkbox",{name:"选择行 0"}));
  expect(change).toHaveBeenLastCalledWith([0,"0"]);
  expect(row).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("checkbox",{name:"全选"}));
  expect(change).toHaveBeenLastCalledWith([0]);
});

it("keeps controlled radio state authoritative and exposes imperative selection on the root",()=>{
  const change=vi.fn(), select=vi.fn(), ref=createRef<TableInstance>();
  const view=render(<Table ref={ref} data={data} columns={columns} rowKey="id" pagination={false}
    selectedKeys={[0]} rowSelection={{type:"radio",selectedRowKeys:["0"]}} onSelect={select} onSelectionChange={change}/>);
  const radios=view.getAllByRole("radio") as HTMLInputElement[];
  fireEvent.click(radios[2]);
  expect(select.mock.calls[0]).toEqual([["0"],"0",data[2]]);
  expect(radios.map(r=>r.checked)).toEqual([true,false,false]);
  act(()=>ref.current?.selectAll());
  expect(change).toHaveBeenCalledTimes(1);
  act(()=>ref.current?.select(["0",0]));
  expect(change).toHaveBeenLastCalledWith(["0"]);
  act(()=>ref.current?.select(0,false));
  expect(change).toHaveBeenLastCalledWith([]);
});

it("publishes a mixed subtree state and keeps the operation header linked to its own column in RTL",()=>{
  const change=vi.fn(), select=vi.fn();
  const tree=[{id:"parent",label:"Hub",children:[{id:1},{id:2}]}];
  const view=render(<Table data={tree} rowKey="id" dir="rtl" defaultSelectedKeys={[2]} pagination={false}
    rowSelection={{checkStrictly:false,showCheckedAll:true,fixed:true}} columns={[{...columns[0],fixed:"right"}]}
    onSelect={select} onSelectionChange={change}/>);
  const control=view.getByRole("checkbox",{name:"选择行 parent"}) as HTMLInputElement;
  expect(control.indeterminate).toBe(true);
  const cells=within(control.closest("tr")!).getAllByRole("cell");
  expect(within(cells[0]).getByText("Hub")).toBeTruthy();
  expect(within(cells[0]).getByRole("button").getAttribute("aria-expanded")).toBe("false");
  const heading=document.getElementById(cells[1].getAttribute("headers")!)!;
  expect(heading.contains(view.getByRole("checkbox",{name:"全选"}))).toBe(true);
  fireEvent.click(control);
  expect(change).toHaveBeenLastCalledWith([2,1]);
  expect(select.mock.lastCall?.[2]).toBe(tree[0]);
});

it("clears onlyCurrent selection on a page change, including the empty-data column span",()=>{
  const change=vi.fn();
  const base={rowSelection:{onlyCurrent:true},rowKey:"id",columns,onSelectionChange:change};
  const view=render(<Table {...base} data={data} defaultSelectedKeys={[0]} pagination={{modelValue:1,pageSize:2}}/>);
  view.rerender(<Table {...base} data={data} pagination={{modelValue:2,pageSize:2}}/>);
  expect(change).toHaveBeenCalledExactlyOnceWith([]);
  view.rerender(<Table {...base} data={[]} empty="No depots"/>);
  expect(view.getByText("No depots").closest("td")?.colSpan).toBe(2);
});
