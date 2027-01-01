import { useState } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useSearchControl } from "../useSearchControl";

const fields = [{ value:"name", label:"Name" }, { value:"id", label:"ID", placeholder:"Device ID" }];

it("preserves unrelated model data and submits the field and keyword accepted by its owner", async () => {
  const original = Object.freeze({name:"before", extra:1});
  const search = vi.fn();
  const view = renderHook(() => {
    const [model, setModel] = useState<Record<string, unknown>>(original);
    const [field, setField] = useState("name");
    return useSearchControl({ fields, field, model, onModelChange:setModel, onFieldChange:setField, onSearch:search });
  });
  const event = new Event("change");
  act(() => view.result.current.selectField("id", event));
  expect(view.result.current.fieldPlaceholder).toBe("Device ID");
  act(() => view.result.current.selectHistory("42", event));
  await waitFor(() => expect(search).toHaveBeenCalledWith({modelField:"id", modelValue:"42", model:{name:undefined, id:"42", extra:1}, recentSearches:["42"]}, event));
  expect(original).toEqual({name:"before", extra:1});
});

it("keeps rejected proposals out of results and gives an explicit null priority over the bound model", async () => {
  const search = vi.fn(), change = vi.fn(), cancel = vi.fn(), commit = vi.fn();
  const model = Object.freeze({name:"actual"});
  const view = renderHook(() => useSearchControl({fields, field:"name", model, value:null, recentSearches:[" previous "],
    onSearch:search, onChange:change, onCommit:commit, onCancel:cancel}));
  const event = new Event("click");
  act(() => view.result.current.selectHistory("new", event));
  expect(change).toHaveBeenCalledWith("new", event);
  await waitFor(() => expect(search).toHaveBeenCalledWith({modelField:"name", modelValue:null, model, recentSearches:["previous"]}, event));
  act(() => view.result.current.cancel(event));
  expect(cancel).toHaveBeenCalledWith(event);
  expect(commit).toHaveBeenLastCalledWith("", event);
  expect(search).toHaveBeenCalledTimes(1);
});

it("trims and bounds history independently of the raw keyword, and falls back when fields disappear", async () => {
  const search = vi.fn();
  const history = Object.freeze([" b ", "a", " ", "c"]);
  const view = renderHook(({options, limit}) => useSearchControl({fields:options, defaultValue:" a ", defaultField:"id",
    recentSearches:history, maxSearchHistoryCount:limit, onSearch:search}), {initialProps:{options:fields, limit:2.9}});
  const event = new Event("search");
  act(() => view.result.current.submit(event));
  await waitFor(() => expect(search.mock.calls[0][0]).toMatchObject({modelField:"id", modelValue:" a ", recentSearches:["a","b"]}));
  view.rerender({options:[fields[0]], limit:Infinity});
  act(() => view.result.current.submit(event));
  await waitFor(() => expect(search.mock.calls[1][0]).toMatchObject({modelField:"name", recentSearches:[]}));
});

it("drops a pending search when its owner disables or unmounts the control in the same event", () => {
  const search = vi.fn();
  const view = renderHook(() => {
    const [disabled, setDisabled] = useState(false);
    return {control:useSearchControl({disabled, onSearch:search}), setDisabled};
  });
  act(() => { view.result.current.control.submit(new Event("search")); view.result.current.setDisabled(true); });
  expect(search).not.toHaveBeenCalled();
  act(() => view.result.current.setDisabled(false));
  act(() => { view.result.current.control.submit(new Event("search")); view.unmount(); });
  expect(search).not.toHaveBeenCalled();
});
