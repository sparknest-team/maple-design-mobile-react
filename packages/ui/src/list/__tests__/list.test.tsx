import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { List } from "..";

afterEach(cleanup);
it("gives explicit children precedence and keeps header and footer outside list semantics",()=>{
  const renderItem=vi.fn();
  render(<List header="Header" footer="Footer" data={["ignored"]} renderItem={renderItem}>
    <List.Item prefix="First" suffix="Last">Body</List.Item>
  </List>);
  const list=screen.getByRole("list");
  expect(list.contains(screen.getByText("Header"))).toBe(false);
  expect(list.contains(screen.getByText("Footer"))).toBe(false);
  expect(screen.getByRole("listitem").textContent).toBe("FirstBodyLast");
  expect(renderItem).not.toHaveBeenCalled();
});
it("forwards native viewport scroll and preserves keyed data rows after reorder",()=>{
  const onScroll=vi.fn();
  const element=(data:string[])=><List data={data} maxHeight={90} onScroll={onScroll}
    renderItem={({item,index})=><List.Item key={item}>{item}{index}</List.Item>}/>;
  const view=render(element(["A","B"]));
  const first=screen.getByText("A0").closest('[role="listitem"]');
  const viewport=screen.getByRole("list").parentElement!;
  fireEvent.scroll(viewport);
  expect(onScroll.mock.calls[0]?.[0].target).toBe(viewport);
  expect(viewport.style.maxHeight).toBe("90px");
  view.rerender(element(["B","A"]));
  expect(screen.getByText("A1").closest('[role="listitem"]')).toBe(first);
});
it("withholds empty feedback during loading and restores it afterward",()=>{
  const view=render(<List data={[]} loading empty="Nothing here"/>);
  expect(screen.queryByText("Nothing here")).toBeNull();
  view.rerender(<List data={[]} empty="Nothing here"/>);
  expect(screen.getByRole("list").textContent).toBe("Nothing here");
});

it.each([true, false])("restores both viewport offsets after activity resumes (scrollbar=%s)", scrollbar => {
  const onScroll = vi.fn();
  const list = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <List scrollbar={scrollbar} maxHeight={80} onScroll={onScroll}><List.Item>Delivery</List.Item></List>
  </Activity>;
  const view = render(list("visible"));
  const viewport = screen.getByRole("list").parentElement!;
  Object.assign(viewport, { scrollTop: 72, scrollLeft: 23 });
  fireEvent.scroll(viewport);
  view.rerender(list("hidden"));
  Object.assign(viewport, { scrollTop: 0, scrollLeft: 0 });
  fireEvent.scroll(viewport);
  view.rerender(list("visible"));
  expect(viewport.scrollTop).toBe(72);
  expect(viewport.scrollLeft).toBe(23);
  expect(onScroll).toHaveBeenCalledTimes(1);
});
