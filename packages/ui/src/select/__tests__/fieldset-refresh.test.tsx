import { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoComplete, type AutoCompleteInstance } from "../../auto-complete";
import { Cascader, type CascaderInstance } from "../../cascader";
import { Select, type SelectInstance } from "..";

afterEach(cleanup);

it.each(["direct", "popup"] as const)("checks the native fieldset before running %s refresh", async editMode => {
  const select = createRef<SelectInstance>();
  const autocomplete = createRef<AutoCompleteInstance>();
  const cascader = createRef<CascaderInstance>();
  const selectOptions = vi.fn(() => ["North"]);
  const autocompleteOptions = vi.fn(() => ["North"]);
  const cascaderOptions = vi.fn(() => [{value:"north", label:"North"}]);
  const loaders = [selectOptions, autocompleteOptions, cascaderOptions];
  const instances = [select, autocomplete, cascader];
  const view = render(<fieldset disabled>
    <Select ref={select} editMode={editMode} options={selectOptions} />
    <AutoComplete ref={autocomplete} editMode={editMode} options={autocompleteOptions} />
    <Cascader ref={cascader} editMode={editMode} options={cascaderOptions} />
  </fieldset>);
  await act(async () => {});
  expect(loaders.map(loader => loader.mock.calls.length)).toEqual([0, 0, 0]);

  const group = view.container.querySelector("fieldset")!;
  await act(async () => { group.disabled = false; });
  expect(loaders.map(loader => loader.mock.calls.length)).toEqual([1, 1, 1]);
  const refresh = instances.map(instance => instance.current!.refresh);
  const refreshAll = () => Promise.all(refresh.map(run => run()));
  await act(async () => {
    group.disabled = true;
    // Invoke the retained public methods before MutationObserver updates React state.
    const requests = refreshAll();
    expect(loaders.map(loader => loader.mock.calls.length)).toEqual([1, 1, 1]);
    await requests;
  });
  await act(async () => { await refreshAll(); });
  expect(loaders.map(loader => loader.mock.calls.length)).toEqual([1, 1, 1]);

  await act(async () => { group.disabled = false; });
  expect(loaders.map(loader => loader.mock.calls.length)).toEqual([2, 2, 2]);
  await act(async () => { await refreshAll(); });
  expect(loaders.map(loader => loader.mock.calls.length)).toEqual([3, 3, 3]);
});
