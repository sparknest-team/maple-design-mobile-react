import { useState } from "react";
import { flushSync } from "react-dom";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../Cascader";

afterEach(cleanup);
const options = [{ value: "east", label: "East", children: [{ value: "port", label: "Port" }] }];

it("commits the selected path immediately and shows its full label on the field", () => {
  const change = vi.fn();
  render(<Cascader options={options} aria-label="Destination" pathMode onChange={change} />);
  fireEvent.click(screen.getByRole("button", { name: "Destination" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "East" }));
  fireEvent.click(screen.getByRole("menuitemradio", { name: "Port" }));
  expect(change).toHaveBeenCalledExactlyOnceWith(["east", "port"]);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name: "Destination" }).textContent).toBe("East / Port");
});

it("discards a multiple-selection draft on Escape and preserves the committed field", () => {
  const change = vi.fn();
  render(<Cascader options={options} multiple defaultOpen aria-label="Destination" onChange={change} />);
  fireEvent.click(screen.getByRole("checkbox", { name: "East" }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  fireEvent.click(screen.getByRole("button", { name: "Destination" }));
  expect((screen.getByRole("checkbox", { name: "East" }) as HTMLInputElement).checked).toBe(false);
});

it("manages selected paths in the same draft and commits through the editor guard", async () => {
  const beforeCommit = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const change = vi.fn(), clear = vi.fn();
  render(<Cascader options={[{ value: "east", label: "East", children: [
    { value: "port", label: "Port" }, { value: "dock", label: "Dock", disabled: true },
  ] }]} pathMode multiple defaultOpen clearable onClear={clear} aria-label="Destination" beforeCommit={beforeCommit}
    defaultValue={[["east", "port"], ["east", "dock"]]} onChange={change} />);
  const editor = screen.getByRole("dialog", { name: "Destination" });
  const toggle = within(editor).getByRole("button", { name: "已选 2 个" });
  const hierarchy = editor.querySelector(".mp-selected-options__options");
  expect(hierarchy).not.toBeNull();
  expect(hierarchy?.contains(toggle)).toBe(false);
  expect(toggle.closest("footer")?.contains(within(editor).getByRole("button", { name: "清空" }))).toBe(true);
  fireEvent.click(toggle);
  const details = screen.getByRole("dialog", { name: "已选 2 个" });
  expect((within(details).getByRole("button", { name: "移除 East / Dock" }) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(within(details).getByRole("button", { name: "移除 East / Port" }));
  fireEvent.click(within(details).getByRole("button", { name: "清空" }));
  expect(clear).toHaveBeenCalledOnce();
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(details).getByRole("button", { name: "关闭" }));
  expect(screen.queryByRole("dialog", { name: "已选 1 个" })).toBeNull();
  expect(editor.querySelector(".mp-selected-options__options")).toBe(hierarchy);
  expect(within(editor).getByRole("button", { name: "已选 1 个" })).toBe(toggle);

  fireEvent.click(toggle);
  const confirm = within(screen.getByRole("dialog", { name: "已选 1 个" })).getByRole("button", { name: "确认" });
  fireEvent.click(confirm);
  await vi.waitFor(() => expect((confirm as HTMLButtonElement).disabled).toBe(false));
  expect(beforeCommit).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();

  fireEvent.click(confirm);
  await vi.waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith([["east", "dock"]]));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name: "Destination" }).textContent).toBe("East / Dock");
});

it("validates an immediate selection before publishing and permits retry after rejection", async () => {
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const change = vi.fn();
  render(<Cascader options={options} defaultOpen beforeCommit={guard} onChange={change} />);
  fireEvent.click(screen.getByRole("menuitem", { name: "East" }));
  const port = screen.getByRole("menuitemradio", { name: "Port" });
  fireEvent.click(port);
  await vi.waitFor(() => expect(screen.getByRole("dialog").hasAttribute("aria-busy")).toBe(false));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(port);
  await vi.waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("port"));
});

it.each(["searchable", "button", "popup"] as const)("forwards focus and cancelable keys from the %s reference", mode => {
  const focus = vi.fn(), blur = vi.fn(), open = vi.fn();
  const keydown = vi.fn<React.KeyboardEventHandler<HTMLElement>>().mockImplementationOnce(e => e.preventDefault());
  render(<Cascader editMode={mode === "popup" ? "popup" : "direct"} filterable={mode === "searchable"}
    open={false} options={options} onOpenChange={open} onFocus={focus} onBlur={blur} onKeyDown={keydown} />);
  const reference = screen.getByRole(mode === "popup" ? "button" : "combobox");
  fireEvent.focus(reference);
  expect(focus).toHaveBeenCalledTimes(1);
  const key = mode === "popup" ? "F2" : "ArrowDown";
  fireEvent.keyDown(reference, {key});
  expect(open).not.toHaveBeenCalled();
  fireEvent.keyDown(reference, {key});
  expect(open).toHaveBeenCalledExactlyOnceWith(true);
  expect(keydown).toHaveBeenCalledTimes(2);
  fireEvent.blur(reference);
  expect(blur).toHaveBeenCalledTimes(1);
});

it.each(["direct", "popup"] as const)("forwards a %s panel key before selecting a leaf", editMode => {
  const change = vi.fn(), keydown = vi.fn<React.KeyboardEventHandler<HTMLElement>>().mockImplementationOnce(e => e.preventDefault());
  render(<Cascader editMode={editMode} options={[{value:"port", label:"Port"}]} defaultOpen
    onChange={change} onKeyDown={keydown} />);
  const option = screen.getByRole("menuitemradio", {name:"Port"});
  fireEvent.keyDown(option, {key:"Enter"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(option, {key:"Enter"});
  expect(keydown).toHaveBeenCalledTimes(2);
  expect(change).toHaveBeenCalledExactlyOnceWith("port");
});

it("uses the fallback for a former leaf and restores its path label when branch selection is enabled", () => {
  const change = vi.fn();
  const fallback = vi.fn((value: unknown) => ({ value, label: "Archived port" }));
  const path = ["east", "port"];
  const field = (branch: boolean, strict: boolean, allowFallback: boolean, reading: boolean) =>
    <Cascader pathMode editMode="popup" defaultValue={path} checkStrictly={strict} readPretty={reading}
      emptyText="No destination" aria-label="Destination" fallbackOption={allowFallback ? fallback : false}
      options={[{value:"east", label:"East", children:[{value:"port", label:"Port",
        children:branch ? [{value:"dock", label:"Dock"}] : undefined}]}]} onChange={change}/>;
  const view = render(field(false, false, true, false));
  expect(view.getByRole("button", {name:"Destination"}).textContent).toBe("East / Port");
  view.rerender(field(true, false, true, true));
  expect(view.getByRole("group", {name:"Destination"}).textContent).toBe("Archived port");
  expect(fallback).toHaveBeenCalledWith(path);
  view.rerender(field(true, false, false, true));
  expect(view.getByText("No destination")).toBeTruthy();
  view.rerender(field(true, true, false, false));
  expect(view.getByRole("button", {name:"Destination"}).textContent).toBe("East / Port");
  expect(change).not.toHaveBeenCalled();
});

it("opens the field at the accepted leaf and allows browsing a different branch without publishing", () => {
  const change = vi.fn();
  const options = [
    {value:"east",label:"East",children:[{value:"port",label:"Port"}]},
    {value:"west",label:"West",children:[{value:"hill",label:"Hill"}]},
  ];
  const view = render(<Cascader editMode="popup" defaultValue={["east","port"]} pathMode
    options={options} aria-label="Destination" onChange={change}/>);
  fireEvent.click(view.getByRole("button",{name:"Destination"}));
  expect(view.getByRole("menuitemradio",{name:"Port"}).getAttribute("aria-checked")).toBe("true");
  expect(view.getAllByRole("menu")).toHaveLength(1);
  expect(view.getByRole("button",{name:"2 Port"}).getAttribute("aria-current")).toBe("step");
  fireEvent.click(view.getByRole("button",{name:"1 East"}));
  const west = view.getByRole("menuitem",{name:"West"});
  west.focus();
  fireEvent.keyDown(west, {key:"ArrowRight"});
  expect(view.getByRole("menuitemradio",{name:"Hill"})).toBeTruthy();
  const hill = view.getByRole("menuitemradio",{name:"Hill"});
  expect(document.activeElement).toBe(hill);
  fireEvent.keyDown(hill, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(west);
  expect(view.getByRole("button",{name:"1 West"}).getAttribute("aria-current")).toBe("step");
  expect(view.queryByRole("menuitemradio",{name:"Port"})).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it.each([
  ["footer", "emptyValue"], ["details", "emptyValue"],
  ["footer", "onClear"], ["details", "onClear"],
] as const)("keeps the replacement popup draft after %s triggers %s", async (surface, callback) => {
  const updated = vi.fn(), cleared = vi.fn();
  function Owner() {
    const [value, setValue] = useState(["north"]);
    return <Cascader editMode="popup" open multiple clearable needConfirm
      aria-label="Destination" value={value} onValueChange={updated} onClear={event => {
        cleared(event);
        if (callback === "onClear") flushSync(() => setValue(["south"]));
      }}
      options={[{ value: "north", label: "North" }, { value: "south", label: "South" }]}
      emptyValue={() => {
        if (callback === "emptyValue") flushSync(() => setValue(["south"]));
        return [];
      }} />;
  }
  render(<Owner />);
  let panel = screen.getByRole("dialog", { name: "Destination" });
  if (surface === "details") {
    fireEvent.click(within(panel).getByRole("button", { name: "已选 1 个" }));
    panel = screen.getByRole("dialog", { name: "已选 1 个" });
  }
  await act(async () => { fireEvent.click(within(panel).getByRole("button", { name: /^(清空|Clear)$/i })); });
  expect(cleared).toHaveBeenCalledTimes(callback === "onClear" ? 1 : 0);
  expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "South" }).checked).toBe(true);
  const confirm = within(screen.getByRole("dialog", { name: "Destination" })).getByRole("button", { name: /确认|确定|confirm/i });
  await act(async () => { fireEvent.click(confirm); });
  expect(updated).not.toHaveBeenCalled();
});

it.each(["direct", "footer", "details"] as const)("retains a selected path disabled during %s clearing", async surface => {
  const updated = vi.fn();
  const cleared = vi.fn();
  function Owner() {
    const [disabled, setDisabled] = useState(false);
    const options = [{ value: "east", label: "East", disabled, children: [{ value: "north", label: "North" }] },
      { value: "west", label: "West", children: [{ value: "south", label: "South" }] }];
    const direct = surface === "direct";
    return <Cascader editMode={direct ? "direct" : "popup"} open={direct ? undefined : true}
      multiple pathMode needConfirm clearable aria-label="Routes" options={options}
      defaultValue={[["east", "north"], ["west", "south"]]} onValueChange={updated} onClear={cleared}
      emptyValue={() => { flushSync(() => setDisabled(true)); return []; }} />;
  }
  render(<Owner />);
  let actions = surface === "direct" ? screen : within(screen.getByRole("dialog", { name: "Routes" }));
  if (surface === "details") {
    fireEvent.click(actions.getByRole("button", { name: "已选 2 个" }));
    actions = within(screen.getByRole("dialog", { name: "已选 2 个" }));
  }
  fireEvent.click(actions.getByRole("button", { name: /^(清空|Clear)$/i }));
  expect(cleared).toHaveBeenCalledOnce();
  if (surface !== "direct") {
    actions = within(screen.getByRole("dialog", { name: surface === "details" ? "已选 1 个" : "Routes" }));
    await act(async () => { fireEvent.click(actions.getByRole("button", { name: /确认|确定|confirm/i })); });
  }
  expect(updated).toHaveBeenCalledExactlyOnceWith([["east", "north"]]);
});
