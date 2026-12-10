import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import NavMenu from "..";
afterEach(cleanup);

it("detects duplicate names across wrapped entries in the same server render",()=>{
  function Wrapped(){return <NavMenu.Item name={0} label="Wrapped"/>;}
  expect(()=>renderToString(<NavMenu><NavMenu.Item name={0}/><Wrapped/></NavMenu>)).toThrow("NavMenu.Item duplicate name: 0");
});

it("scopes names to their menu and preserves distinct numeric, string, empty and unnamed identifiers",()=>{
  const items=<><NavMenu.Item name={0}/><NavMenu.Item name="0"/><NavMenu.Item name=""/><NavMenu.Item/><NavMenu.Item/></>;
  const view=<StrictMode><NavMenu>{items}</NavMenu><NavMenu>{items}</NavMenu></StrictMode>;
  expect(renderToString(view)).toContain("data-nav-item");
  render(view);
  expect(screen.getAllByRole("button")).toHaveLength(10);
});

it("accepts swaps and insertion before a renamed entry in a single commit",()=>{
  const change=vi.fn();
  const menu=(names:string[],ids:number[])=><NavMenu onActiveItemChange={change}>
    {names.map((name,i)=><NavMenu.Item key={ids[i]} name={name} label={name}/>)}
  </NavMenu>;
  const view=render(menu(["first","second"],[1,2]));
  view.rerender(menu(["second","first"],[1,2]));
  fireEvent.click(screen.getByRole("button",{name:"second"}));
  fireEvent.click(screen.getByRole("button",{name:"first"}));
  expect(change.mock.calls).toEqual([["second"],["first"]]);
  view.rerender(menu(["first","second","third"],[3,1,2]));
  expect(screen.getAllByRole("button")).toHaveLength(3);
  expect(()=>view.rerender(menu(["first","second","first"],[3,1,2]))).toThrow("NavMenu.Item duplicate name: first");
});

it("keeps outer and nested keyboard navigation in their own bar, including after panel retention",()=>{
  render(<NavMenu popupContainer={false}>
    <NavMenu.Item label="One" defaultOpen renderContent={()=><NavMenu>
      <NavMenu.Item label="Inner A"/><NavMenu.Item label="Inner B"/>
    </NavMenu>}/>
    <NavMenu.Item label="Two"/>
  </NavMenu>);
  const button=(name:string)=>screen.getByRole("button",{name});
  fireEvent.keyDown(button("Inner A"),{key:"ArrowRight"});
  expect(document.activeElement).toBe(button("Inner B"));
  fireEvent.click(button("One"));
  fireEvent.keyDown(button("One"),{key:"ArrowRight"});
  expect(document.activeElement).toBe(button("Two"));
});
