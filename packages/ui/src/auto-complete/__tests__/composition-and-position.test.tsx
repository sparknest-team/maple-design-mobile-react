import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoComplete } from "..";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it.each(["direct","popup"] as const)("waits for IME completion before searching in %s mode", async editMode => {
  const search=vi.fn(), change=vi.fn(), select=vi.fn();
  render(<AutoComplete editMode={editMode} defaultOpen shouldOpen={()=>true} options={["中文站","中心站"]}
    onSearch={search} onChange={change} onSelect={select}/>);
  const input=screen.getByRole("combobox") as HTMLInputElement;
  fireEvent.focus(input);
  await screen.findByRole("option",{name:"中心站"});
  fireEvent.compositionStart(input);
  fireEvent.change(input,{target:{value:"zhong"}});
  fireEvent.keyDown(input,{key:"Enter",keyCode:229,isComposing:true});
  expect(fireEvent.keyDown(input,{key:"Enter"})).toBe(true);
  expect(input.value).toBe("zhong");
  expect(search).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input,{data:"中文",target:{value:"中文"}});
  fireEvent.input(input,{target:{value:"中文"}});
  expect(search.mock.calls.map(([value])=>value)).toEqual(["中文"]);
  expect(change.mock.calls.map(([value])=>value)).toEqual(editMode==="direct" ? ["中文"] : []);
  expect(await screen.findByRole("option",{name:"中文站"})).toBeTruthy();
  expect(screen.queryByRole("option",{name:"中心站"})).toBeNull();
  fireEvent.keyDown(input,{key:"Enter"});
  expect(select.mock.calls.map(([value])=>value)).toEqual(["中文站"]);
  expect(change.mock.calls.at(-1)?.[0]).toBe("中文站");
});

it.each([false,undefined] as const)("positions the suggestions below the field and tracks scroll with container %s", async popupContainer => {
  let top=700;
  const original=HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement) {
    if (this.matches(".mp-auto-complete")) return new DOMRect(40,top,280,48);
    if (this.matches(".mp-trigger[data-placement],div.mp-trigger")) return new DOMRect(0,0,280,200);
    return original.call(this);
  });
  render(<AutoComplete editMode="direct" popupContainer={popupContainer} shouldOpen={()=>true} options={["Port"]}/>);
  const input=screen.getByRole("combobox");
  fireEvent.focus(input);
  const option=await screen.findByRole("option");
  const popup=option.closest<HTMLElement>("div.mp-trigger")!;
  expect([popup.style.top,popup.style.left,popup.style.width]).toEqual(["752px","40px","280px"]);
  top=300;
  fireEvent.scroll(window);
  await waitFor(()=>expect(popup.style.top).toBe("352px"));
  expect(input.getAttribute("aria-expanded")).toBe("true");
});

it("accepts full trigger options while the input owns suggestion visibility", async () => {
  const external = document.createElement("div");
  document.body.append(external);
  const onOpenChange = vi.fn(), onEditorOpenChange = vi.fn();
  try {
    const view = render(<AutoComplete editMode="direct" value="Port" shouldOpen={() => true}
      onOpenChange={onEditorOpenChange}
      options={["Port depot"]} popupContainer={false}
      triggerProps={{
        open: true,
        defaultOpen: true,
        disabled: true,
        trigger: "hover",
        onOpenChange,
        renderReference: () => <button type="button">Replacement control</button>,
        popupContainer: external,
        placement: "top-start",
        popupOffset: 8,
      }} />);
    const input = screen.getByRole("combobox");
    expect(screen.queryByRole("button", {name: "Replacement control"})).toBeNull();
    expect(input.getAttribute("aria-expanded")).toBe("false");
    fireEvent.focus(input);
    const option = await screen.findByRole("option", {name: "Port depot"});
    expect(view.container.contains(option)).toBe(true);
    expect(external.contains(option)).toBe(false);
    expect(option.closest("[data-placement]")?.getAttribute("data-placement")).toBe("top-start");
    fireEvent.blur(input);
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent.focus(input);
    await screen.findByRole("option", {name: "Port depot"});
    fireEvent.click(document.body);
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(onEditorOpenChange).not.toHaveBeenCalled();
  } finally {
    external.remove();
  }
});

it("forwards default focus requests from the suggestion Trigger", async () => {
  const listener = vi.fn();
  render(<AutoComplete editMode="direct" value="Port" options={["Port depot"]}
    triggerProps={{onOpenChange:listener}} />);
  const input = screen.getByRole("combobox");
  fireEvent.focus(input);
  await screen.findByRole("option", {name:"Port depot"});
  expect(listener.mock.calls).toEqual([[true]]);
  fireEvent.blur(input);
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(listener.mock.calls).toEqual([[true],[false]]);
});
