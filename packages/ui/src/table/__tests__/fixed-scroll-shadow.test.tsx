import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Table } from "../index";

afterEach(cleanup);

const data = Array.from({length: 4}, (_, index) => ({
  key: String(index),
  name: "Order " + index,
  action: "Review",
}));
const columns = [
  {dataIndex: "name", title: "Order", width: 360},
  {dataIndex: "action", title: "Action", fixed: "right" as const, width: 120},
];

it.each([false, true])("assigns physical scroll edges and only one shadow per frozen side (virtual=%s)", virtual => {
  const draw = (selection: boolean, dir: "ltr" | "rtl" = "ltr") =>
    <Table data={data} columns={columns} pagination={false} dir={dir} rowSelection={selection ? {} : undefined}
      virtualListProps={virtual ? {height: 120, estimatedSize: 32, fixedSize: true} : undefined} />;
  const view = render(draw(true));
  const frame = view.container.querySelector(".mp-table-scroll-frame")!;
  const scroller = view.container.querySelector<HTMLElement>(virtual ? ".mp-table-body" : ".mp-table-container")!;
  Object.defineProperties(scroller, {
    clientWidth: {value: 200},
    scrollWidth: {configurable: true, value: 500},
  });
  const scrollTo = (position: number) => {
    scroller.scrollLeft = position;
    fireEvent.scroll(scroller);
  };

  scrollTo(0);
  expect(frame.classList.contains("mp-table-scroll-position-left")).toBe(true);
  expect(frame.classList.contains("mp-table-has-fixed-col-left")).toBe(true);
  expect(frame.classList.contains("mp-table-has-fixed-col-right")).toBe(true);
  expect(frame.querySelector("tbody .mp-table-col-fixed-left-last")).toBeTruthy();
  scrollTo(120);
  expect(frame.classList.contains("mp-table-scroll-position-middle")).toBe(true);
  scrollTo(300);
  expect(frame.classList.contains("mp-table-scroll-position-right")).toBe(true);

  view.rerender(draw(false, "rtl"));
  scrollTo(0);
  expect(frame.classList.contains("mp-table-scroll-position-right")).toBe(true);
  expect(frame.classList.contains("mp-table-has-fixed-col-left")).toBe(false);
  expect(frame.classList.contains("mp-table-has-fixed-col-right")).toBe(true);
  scrollTo(-300);
  expect(frame.classList.contains("mp-table-scroll-position-left")).toBe(true);

  Object.defineProperty(scroller, "scrollWidth", { value: 200 });
  scrollTo(0);
  expect(frame.className).not.toMatch(/scroll-position-(?:left|right|middle)/);
});
