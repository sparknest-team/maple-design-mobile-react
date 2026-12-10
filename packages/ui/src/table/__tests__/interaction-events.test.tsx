import { act, cleanup, createEvent, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Table from "../index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const rows = [{ key: "north", warehouse: "North" }, { key: "south", warehouse: "South" }];
const columns = [{ dataIndex: "warehouse", title: "Warehouse" }];

it.each([false, true])("forwards native row touches through the default and virtual custom rows (%s)", virtual => {
  const start = vi.fn(), end = vi.fn(), cancel = vi.fn();
  const view = render(<Table data={rows} columns={columns} pagination={false}
    virtualListProps={virtual ? { height: 80, estimatedSize: 32 } : undefined}
    renderRow={virtual ? ({ props }) => <tr {...props} /> : undefined}
    onRowTouchStart={start} onRowTouchEnd={end} onRowTouchCancel={cancel} />);
  const cell = view.getByText("North");
  const down = createEvent.touchStart(cell);
  const up = createEvent.touchEnd(cell);
  const aborted = createEvent.touchCancel(cell);
  fireEvent(cell, down);
  fireEvent(cell, up);
  fireEvent(cell, aborted);
  expect(start).toHaveBeenCalledExactlyOnceWith(rows[0], down);
  expect(end).toHaveBeenCalledExactlyOnceWith(rows[0], up);
  expect(cancel).toHaveBeenCalledExactlyOnceWith(rows[0], aborted);
});

it("routes header clicks, cell and row actions, and debounces hover for the latest cell", () => {
  vi.useFakeTimers();
  const header = vi.fn(), enter = vi.fn(), leave = vi.fn();
  const calls: string[] = [];
  const view = render(<Table data={rows} columns={columns} pagination={false}
    onHeaderClick={header} onCellMouseEnter={enter} onCellMouseLeave={leave}
    onCellDoubleClick={() => calls.push("cell double click")}
    onRowDoubleClick={() => calls.push("row double click")}
    onCellContextMenu={() => calls.push("cell context menu")}
    onRowContextMenu={() => calls.push("row context menu")} />);
  const north = view.getByText("North"), south = view.getByText("South");
  fireEvent.click(view.getByRole("columnheader"));
  expect(header).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ dataIndex: "warehouse" }), expect.anything());
  fireEvent.doubleClick(north);
  fireEvent.contextMenu(north);
  expect(calls).toEqual(["cell double click", "row double click", "cell context menu", "row context menu"]);

  fireEvent.mouseEnter(north);
  fireEvent.mouseEnter(south);
  fireEvent.mouseLeave(south);
  act(() => vi.advanceTimersByTime(30));
  expect(enter).toHaveBeenCalledExactlyOnceWith(rows[1], expect.anything(), expect.anything());
  expect(leave).toHaveBeenCalledExactlyOnceWith(rows[1], expect.anything(), expect.anything());
  fireEvent.mouseEnter(north);
  view.unmount();
  act(() => vi.advanceTimersByTime(30));
  expect(enter).toHaveBeenCalledOnce();
});
