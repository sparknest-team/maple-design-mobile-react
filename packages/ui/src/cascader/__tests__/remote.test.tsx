import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderOption, type CascaderProps } from "../index";

type RemoteOptions = Extract<CascaderProps["options"], (...args: never[]) => unknown>;

afterEach(() => { cleanup(); vi.useRealTimers(); });

it("aborts the previous query as soon as typing starts and accepts only the latest server options", async () => {
  vi.useFakeTimers();
  const finish: ((items: CascaderOption[]) => void)[] = [];
  const load = vi.fn<RemoteOptions>(() => new Promise(resolve => finish.push(resolve)));
  const error = vi.fn(), change = vi.fn();
  render(<Cascader defaultOpen filterable options={load} onLoadError={error} onChange={change} searchDelay={50} />);
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, { target: { value: "ha" } });
  expect(load.mock.calls[0][1].signal.aborted).toBe(true);
  act(() => vi.advanceTimersByTime(50));
  fireEvent.change(input, { target: { value: "harbor" } });
  expect(load.mock.calls[1][1].signal.aborted).toBe(true);
  act(() => vi.advanceTimersByTime(50));
  expect(load.mock.calls.map(([query]) => query)).toEqual(["", "ha", "harbor"]);
  await act(async () => { finish[2]([{value: 1, label: "Port"}]); finish[0]([]); finish[1]([]); });
  fireEvent.click(screen.getByRole("menuitemradio", { name: "Port" }));
  expect(change).toHaveBeenCalledExactlyOnceWith(1);
  expect(error).not.toHaveBeenCalled();
});

it("ignores a replaced loader's rejection and reports only current failures", async () => {
  let reject!: (reason: Error) => void;
  const load = vi.fn<RemoteOptions>(() => new Promise((_, fail) => { reject = fail; }));
  const error = vi.fn();
  const view = render(<Cascader defaultOpen options={load} onLoadError={error} />);
  view.rerender(<Cascader defaultOpen options={[{value:"Local"}]} onLoadError={error} />);
  expect(load.mock.calls[0][1].signal.aborted).toBe(true);
  await act(async () => reject(Error("stale")));
  expect(screen.getByRole("menuitemradio", { name: "Local" })).toBeTruthy();
  expect(error).not.toHaveBeenCalled();
  const failure = Error("offline");
  await act(async () => view.rerender(<Cascader defaultOpen options={() => Promise.reject(failure)} onLoadError={error} />));
  expect(error).toHaveBeenCalledExactlyOnceWith(failure);
});

it("allows Escape during a pending remote search and cancels deferred dispatch", async () => {
  vi.useFakeTimers();
  const load = vi.fn<RemoteOptions>(async () => []);
  await act(async () => { render(<Cascader defaultOpen filterable options={load} />); });
  fireEvent.change(screen.getByRole("searchbox"), {target:{value:"future"}});
  fireEvent.keyDown(screen.getByRole("dialog"), {key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  act(() => vi.runAllTimers());
  expect(load).toHaveBeenCalledTimes(1);
});
