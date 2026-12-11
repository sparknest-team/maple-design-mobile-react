import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PickerColumnView } from "../PickerColumnView";
afterEach(cleanup);
it("exposes the active option separately from checkmarks and ignores composing or modified keys",()=>{
  const select=vi.fn();
  const props={id:"city",label:"City",column:{index:0,options:[{text:"Boston"},{text:"Paris",disabled:true},{text:"Lima"}]},selectedValues:["Lima"],
    optionHeight:44,center:110,onSelect:select,describedBy:"hint",invalid:true};
  const {getByRole,rerender}=render(<PickerColumnView {...props}/>);
  const list=getByRole("listbox",{name:"City"});
  expect(list.getAttribute("aria-activedescendant")).toBe(getByRole("option",{name:"Boston"}).id);
  expect(list.getAttribute("aria-describedby")).toBe("hint");
  expect(getByRole("option",{name:"Lima"}).classList.contains("mp-picker__option--selected")).toBe(true);
  expect(getByRole("option",{name:"Lima"}).getAttribute("aria-selected")).toBe("false");
  expect(getByRole("option",{name:"Lima"}).querySelector('svg.mp-picker__option-check[mp-picker-cover][aria-hidden="true"]')).toBeTruthy();
  fireEvent.keyDown(list,{key:"ArrowDown",ctrlKey:true});
  fireEvent.keyDown(list,{key:"End",isComposing:true});
  fireEvent.click(getByRole("option",{name:"Paris"}));
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(list,{key:"ArrowDown"});
  expect(select.mock.calls).toEqual([[2, "keyboard"]]);
  rerender(<PickerColumnView {...props} disabled/>);
  fireEvent.click(getByRole("option",{name:"Lima"}));
  expect(list.tabIndex).toBe(-1);
  expect(list.hasAttribute("aria-activedescendant")).toBe(false);
  expect(select).toHaveBeenCalledTimes(1);
});
