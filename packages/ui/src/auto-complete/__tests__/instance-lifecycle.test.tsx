import {Activity,createRef} from "react";
import {act,cleanup,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {AutoComplete,type AutoCompleteInstance,type AutoCompleteProps} from "..";

afterEach(cleanup);

it("keeps retained methods attached to the current editor across presentation changes",async()=>{
  const ref=createRef<AutoCompleteInstance>();
  const first=vi.fn(async()=>["Initial"]),latest=vi.fn(async()=>["Current"]);
  const draw=(editMode:AutoCompleteProps["editMode"],options=first)=><AutoComplete ref={ref}
    aria-label="Destination" editMode={editMode} defaultOpen={editMode!=="direct"} options={options}/>;
  const view=render(draw("direct"));
  const api=ref.current!,{focus,blur,refresh}=api;
  act(()=>focus());
  expect(document.activeElement).toBe(view.getByRole("combobox"));

  view.rerender(draw("popup",latest));
  const dialog=await view.findByRole("dialog");
  const editor=within(dialog).getByRole("combobox");
  act(()=>{(editor as HTMLElement).blur();});
  expect(document.activeElement).not.toBe(editor);
  act(()=>focus());
  expect(document.activeElement).toBe(editor);
  act(()=>blur());
  expect(document.activeElement).not.toBe(editor);
  expect(ref.current).toBe(api);
  await act(async()=>{});
  const loaded=latest.mock.calls.length;
  await act(async()=>refresh());
  expect(latest).toHaveBeenCalledTimes(loaded+1);

  view.rerender(draw("direct",latest));
  act(()=>focus());
  expect(document.activeElement).toBe(view.getByRole("combobox"));
  act(()=>blur());
  expect(document.activeElement).not.toBe(view.getByRole("combobox"));
  view.unmount();
  const before=latest.mock.calls.length;
  act(()=>{focus();blur();});
  await refresh();
  expect(latest).toHaveBeenCalledTimes(before);
});

it("ignores retained commands while hidden and resumes the same handle after Activity restores it",async()=>{
  const ref=createRef<AutoCompleteInstance>(),loader=vi.fn(async()=>["Harbor"]);
  const draw=(mode:"visible"|"hidden")=><Activity mode={mode}>
    <AutoComplete ref={ref} editMode="direct" options={loader}/>
  </Activity>;
  const view=render(draw("visible"));
  await act(async()=>{});
  const api=ref.current!;
  view.rerender(draw("hidden"));
  const before=loader.mock.calls.length;
  act(()=>{api.focus();api.blur();});
  await api.refresh();
  expect(loader).toHaveBeenCalledTimes(before);
  view.rerender(draw("visible"));
  await act(async()=>{});
  expect(ref.current).toBe(api);
  act(()=>api.focus());
  expect(document.activeElement).toBe(view.getByRole("combobox"));
  act(()=>api.blur());
  expect(document.activeElement).not.toBe(view.getByRole("combobox"));
});
