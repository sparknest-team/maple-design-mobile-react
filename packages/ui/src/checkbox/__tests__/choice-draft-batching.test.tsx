import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Radio, type RadioInstance } from "../../radio";
import { Slider } from "../../slider";
import { Switch } from "../../switch";
import { Checkbox, type CheckboxGroupInstance, type CheckboxInstance } from "../index";

afterEach(cleanup);

function confirmDraft() {
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
}

it("keeps imperative checkbox toggles and immediate group inversion in sync with the draft", async () => {
  const checkbox = createRef<CheckboxInstance>();
  const group = createRef<CheckboxGroupInstance>();
  const change = vi.fn();
  const view = render(<Checkbox ref={checkbox} defaultOpen editMode="popup" onChange={change} />);
  const input = screen.getByRole("checkbox") as HTMLInputElement;

  act(() => {
    checkbox.current?.toggle();
    checkbox.current?.toggle();
  });
  expect(input.checked).toBe(false);
  expect(change).not.toHaveBeenCalled();
  view.unmount();

  render(<Checkbox.Group ref={group} key="group" defaultOpen editMode="popup"
    defaultValue={["a"]} options={["a", "b", "c"]} onChange={change} />);
  act(() => {
    expect(group.current?.checkAll()).toEqual(["a", "b", "c"]);
    expect(group.current?.inverseAll()).toEqual([]);
    fireEvent.click(screen.getByRole("checkbox", { name: "b" }));
  });
  expect(screen.getAllByRole("checkbox", { checked: true })).toHaveLength(1);
  expect(change).not.toHaveBeenCalled();
  confirmDraft();
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(["b"], expect.any(Event)));
});

it("can restore a standalone radio choice after clearing its draft in the same batch", () => {
  const radio = createRef<RadioInstance>();
  const change = vi.fn();
  render(<Radio ref={radio} defaultOpen editMode="popup" value={1} defaultChecked={1}
    clearable emptyValue={null} onChange={change}>Option</Radio>);
  const dialog = screen.getByRole("dialog");
  const clear = within(dialog).getByRole("button", { name: /清空|清除|clear/i });
  const input = within(dialog).getByRole("radio") as HTMLInputElement;

  act(() => {
    fireEvent.click(clear);
    radio.current?.select();
  });
  expect(input.checked).toBe(true);
  expect(change).not.toHaveBeenCalled();
});

it("uses the latest switch draft for two activations in the same batch", () => {
  const change = vi.fn();
  render(<Switch defaultOpen editMode="popup" defaultValue={false} onChange={change} />);
  const control = screen.getByRole("switch");

  act(() => {
    fireEvent.click(control);
    fireEvent.click(control);
  });
  expect(control.getAttribute("aria-checked")).toBe("false");
  expect(change).not.toHaveBeenCalled();
});

it("applies each slider keyboard step to the latest draft and confirms once", async () => {
  const change = vi.fn();
  render(<Slider defaultOpen editMode="popup" defaultValue={10} onChange={change} />);
  const thumb = screen.getByRole("slider");

  act(() => {
    fireEvent.keyDown(thumb, { key: "ArrowUp" });
    fireEvent.keyDown(thumb, { key: "ArrowUp" });
  });
  expect(thumb.getAttribute("aria-valuenow")).toBe("12");
  expect(change).not.toHaveBeenCalled();
  confirmDraft();
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(12));
});
