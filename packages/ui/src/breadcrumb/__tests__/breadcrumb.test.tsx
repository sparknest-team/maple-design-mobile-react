import { createPortal } from "react-dom";
import { Fragment } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Breadcrumb, BreadcrumbItem } from "../index";
afterEach(cleanup);

it("preserves first and last links and passes the omitted interval to the marker", () => {
  const routes = ["Home","Team","Tasks","Draft","Edit"].map(label=>({label,path:"/"+label}));
  const more=vi.fn(({count})=><span>{count} hidden</span>);
  const view=render(<Breadcrumb routes={routes} maxCount={2} moreIcon={more}/>);
  expect(more).toHaveBeenCalledWith({omittedItems:routes.slice(1,4),start:1,end:3,count:3});
  expect(screen.getByRole("link",{name:"Home"}).getAttribute("href")).toBe("/Home");
  expect(screen.getByText("Edit").getAttribute("aria-current")).toBe("page");
  expect(screen.queryByText("Draft")).toBeNull();
  view.rerender(<Breadcrumb routes={routes.slice(0,3)} maxCount={2}/>);
  expect(screen.getAllByRole("link")).toHaveLength(2);
});

it("uses fragment item order and permits a per-item numeric separator", () => {
  render(<Breadcrumb separator=">"><Fragment><Breadcrumb.Item href="/a" separator={0}>A</Breadcrumb.Item>
    <BreadcrumbItem>B</BreadcrumbItem></Fragment></Breadcrumb>);
  expect(screen.getByText("0").getAttribute("aria-hidden")).toBe("true");
  expect(screen.getByText("B").getAttribute("aria-current")).toBe("page");
});

it("exposes separate navigation and menu controls and selects a route without following the parent link", async () => {
  const route={label:"Archived",path:"/archive"}, select=vi.fn();
  render(<Breadcrumb routes={[{label:"Team",path:"/team",children:[route]},{label:"Here",path:"/here"}]} onSelect={select}/>);
  const link=screen.getByRole("link",{name:"Team"}), button=screen.getByRole("button",{name:/Team/});
  expect(link.hasAttribute("aria-haspopup")).toBe(false);
  fireEvent.keyDown(button,{key:"ArrowDown"});
  const option=await screen.findByRole("menuitem",{name:"Archived"});
  await waitFor(()=>expect(document.activeElement).toBe(option));
  fireEvent.click(option);
  expect(select).toHaveBeenCalledWith(route,expect.anything());
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

it("renders labels only for visible routes and supplies full paths after expanding", () => {
  const routes = ["a","b","c","d"].map(label => ({label,path:"/"+label}));
  const itemRender = vi.fn(({paths}:{paths:string[]}) => paths.join("/"));
  const view = render(<Breadcrumb routes={routes} itemRender={itemRender} maxCount={2}/>);
  expect(itemRender.mock.calls.map(([scope]) => scope.paths)).toEqual([["a"],["a","b","c","d"]]);
  itemRender.mockClear();
  view.rerender(<Breadcrumb routes={routes} itemRender={itemRender}/>);
  expect(itemRender.mock.calls.map(([scope]) => scope.paths)).toEqual([["a"],["a","b"],["a","b","c"],["a","b","c","d"]]);
});

it("anchors the menu to an external button and positions it within the requested portal", async () => {
  const tree = (offsetX:number) => <>
    <button id="breadcrumb-shortcut">Shortcut</button><aside id="breadcrumb-host"/>
    <Breadcrumb><Breadcrumb.Item href="/projects" droplist={[{label:"Archive",path:"/archive"}]}
      dropdownProps={{reference:"#breadcrumb-shortcut",popupContainer:"#breadcrumb-host",placement:"bottom-start",autoFitPosition:false,offsetX}}>
      Projects
    </Breadcrumb.Item></Breadcrumb>
  </>;
  const view = render(tree(0));
  const shortcut = screen.getByRole("button",{name:"Shortcut"});
  fireEvent.keyDown(shortcut,{key:"ArrowDown"});
  const option = await screen.findByRole("menuitem",{name:"Archive"});
  const panel = option.closest<HTMLElement>("[data-placement]")!;
  expect(panel.closest("#breadcrumb-host")).toBeTruthy();
  expect(panel.dataset.placement).toBe("bottom-start");
  const left = parseFloat(panel.style.left);
  view.rerender(tree(24));
  await waitFor(() => expect(parseFloat(panel.style.left)).toBeCloseTo(left+24));
  fireEvent.keyDown(option,{key:"Escape"});
  await waitFor(() => expect(document.activeElement).toBe(shortcut));
});

it("derives the current page and separators from the rendered order after items move", () => {
  const a = <Breadcrumb.Item key="a" index={1}>A</Breadcrumb.Item>;
  const b = <Breadcrumb.Item key="b" index={0}>B</Breadcrumb.Item>;
  const trail = (reverse: boolean) => <Breadcrumb separator="→"><>{reverse ? [b,a] : [a,b]}</></Breadcrumb>;
  const view = render(trail(false));
  const page = () => view.container.querySelector('[aria-current="page"]');
  expect(page()).toBe(screen.getByText("B"));
  expect(screen.getByText("→").previousElementSibling?.textContent).toBe("A");
  view.rerender(trail(true));
  expect(page()).toBe(screen.getByText("A"));
  expect(screen.getByText("→").previousElementSibling?.textContent).toBe("B");
});

it("only emits the link action for clicks in the native breadcrumb item", () => {
  const click = vi.fn(event => event.preventDefault()), external = vi.fn();
  render(<Breadcrumb><BreadcrumbItem href="#projects" onClick={click}>
    <span>Projects</span>
    {createPortal(<button onClick={external}>External action</button>, document.body)}
  </BreadcrumbItem><BreadcrumbItem>Current project</BreadcrumbItem></Breadcrumb>);
  fireEvent.click(screen.getByRole("button", {name: "External action"}));
  expect(external).toHaveBeenCalledTimes(1);
  expect(click).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Projects"));
  expect(click).toHaveBeenCalledTimes(1);
});
