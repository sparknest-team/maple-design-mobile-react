import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderInstance, type CascaderProps } from "../index";

type RemoteOptions = Extract<CascaderProps["options"], (...args: never[]) => unknown>;

afterEach(cleanup);
it("retries before opening and retains the resolved label and request owner across sessions", async () => {
  const ref = createRef<CascaderInstance>(), error = vi.fn();
  const load = vi.fn<RemoteOptions>().mockRejectedValueOnce(Error("offline"))
    .mockResolvedValue([{ value: "p", label: "Port" }]);
  const view = render(<Cascader ref={ref} options={load} onLoadError={error} value="p" />);
  await vi.waitFor(() => expect(error).toHaveBeenCalledTimes(1));
  await act(() => ref.current!.refresh());
  const trigger = screen.getByRole("button", { name: "Port" });
  fireEvent.click(trigger);
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  fireEvent.click(trigger);
  expect(load).toHaveBeenCalledTimes(2);
  const old = ref.current!;
  view.unmount();
  await old.refresh();
  expect(load).toHaveBeenCalledTimes(2);
});

it("focuses the opened editor and blurs only its own focused control", () => {
  const ref = createRef<CascaderInstance>();
  render(<><Cascader ref={ref} filterable /><button>Outside</button></>);
  act(() => ref.current!.focus());
  const input = screen.getByRole("searchbox");
  expect(document.activeElement).toBe(input);
  act(() => ref.current!.blur());
  expect(document.activeElement).not.toBe(input);
  const outside = screen.getByText("Outside");
  act(() => outside.focus());
  act(() => ref.current!.blur());
  expect(document.activeElement).toBe(outside);
});

it("restores the blank query on reopen and ignores an old search that finishes later", async () => {
  const ref = createRef<CascaderInstance>();
  let settle!: (items: {value:string}[]) => void;
  const load = vi.fn<RemoteOptions>(query => query ? new Promise(resolve => { settle = resolve; }) : [{value:"All"}]);
  render(<Cascader ref={ref} options={load} filterable defaultOpen searchDelay={0} />);
  await screen.findByRole("menuitemradio", {name:"All"});
  fireEvent.change(screen.getByRole("searchbox"), {target:{value:"port"}});
  await vi.waitFor(() => expect(load.mock.calls.map(([q])=>q)).toEqual(["","port"]));
  fireEvent.keyDown(screen.getByRole("dialog"), {key:"Escape"});
  act(() => ref.current!.focus());
  await screen.findByRole("menuitemradio", {name:"All"});
  expect(load.mock.calls[1][1].signal.aborted).toBe(true);
  await act(async () => settle([{value:"Stale"}]));
  expect(screen.queryByText("Stale")).toBeNull();
  expect(load.mock.calls.map(([q])=>q)).toEqual(["","port",""]);
});
