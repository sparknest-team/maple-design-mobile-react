import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader, type CascaderTriggerOptions } from "../index";

afterEach(cleanup);
const options = [{ value:"port", label:"Port" }];

it("uses nested container and positioning options and gives the field container precedence", () => {
  const target = document.body.appendChild(document.createElement("div"));
  try {
    const presentation: CascaderTriggerOptions = {popupContainer:target, placement:"top-end", autoFitPosition:false,
      popupOffset:12, popupClass:"region-menu", popupStyle:{backgroundColor:"red"}};
    const view = render(<Cascader editMode="direct" options={options} open triggerProps={presentation} />);
    const popup = target.querySelector<HTMLElement>(".region-menu")!;
    expect(popup.dataset.placement).toBe("top-end");
    expect(popup.style.backgroundColor).toBe("red");
    expect(popup.contains(screen.getByRole("menuitemradio"))).toBe(true);
    view.rerender(<Cascader editMode="direct" options={options} open popupContainer={false} triggerProps={presentation} />);
    expect(target.querySelector(".region-menu")).toBeNull();
    expect(view.container.querySelector(".region-menu")?.contains(screen.getByRole("menuitemradio"))).toBe(true);
  } finally { cleanup(); target.remove(); }
});

it("keeps visibility with the field and respects nested dismissal and unmount options", () => {
  const callback = vi.fn();
  const legacy = {open:true, defaultOpen:true, disabled:false, onOpenChange:callback, unmountOnClose:true,
    clickOutsideToClose:false, escToClose:false, popupClass:"owned-popup"} as unknown as CascaderTriggerOptions;
  const props = {editMode:"direct" as const, options, unmountOnClose:false, triggerProps:legacy};
  const view = render(<Cascader {...props} readOnly />);
  fireEvent.click(screen.getByRole("combobox"));
  expect(document.querySelector(".owned-popup")).toBeNull();
  view.rerender(<Cascader {...props} />);
  fireEvent.click(screen.getByRole("combobox"));
  fireEvent.click(document.body);
  fireEvent.keyDown(screen.getByRole("menuitemradio"), {key:"Escape"});
  expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(screen.getByRole("combobox"));
  expect(document.querySelector(".owned-popup")).toBeNull();
  expect(callback).not.toHaveBeenCalled();
});

it("fits the reference width and restores the configured width when fitting is switched off", () => {
  const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    return new DOMRect(0,0,this.classList.contains("mp-cascader") ? 224 : 32,28);
  });
  try {
    const props = {editMode:"direct" as const, options, open:true, autoFitPopupWidth:true};
    const style = {width:"12em"};
    const view = render(<Cascader {...props} triggerProps={{popupClass:"size-check",popupStyle:style}} />);
    const popup = document.querySelector<HTMLElement>(".size-check")!;
    expect(popup.style.width).toBe("224px");
    view.rerender(<Cascader {...props} triggerProps={{popupClass:"size-check", popupStyle:style, autoFitPopupWidth:false}} />);
    expect(popup.style.width).toBe("12em");
  } finally { rect.mockRestore(); }
});
