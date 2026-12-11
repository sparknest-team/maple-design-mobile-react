import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { useSearchInput } from "../useSearchInput";

afterEach(cleanup);
function Editors({ active }: { active: boolean }) {
  const { reference, popup } = useSearchInput(active,
    {id:"term", name:"query", form:"filters", tabIndex:3, "aria-label":"Term"});
  return <>
    <form id="filters"><label htmlFor="term">Search</label><input {...reference} defaultValue="reference"/></form>
    <input {...popup} defaultValue="editor"/>
  </>;
}

it("moves the external label and keyboard target while retaining a single successful native field", () => {
  const view = render(<Editors active={false}/>);
  const form = view.container.querySelector("form")!;
  const [reference, editor] = view.container.querySelectorAll("input");
  const label = view.container.querySelector("label")!;
  expect(screen.getByRole("textbox", {name:"Term"})).toBe(reference);
  expect(label.control).toBe(reference);
  expect(editor.form).toBeNull();
  view.rerender(<Editors active/>);
  expect(screen.getByRole("textbox", {name:"Term"})).toBe(editor);
  expect(label.control).toBe(editor);
  expect(reference.tabIndex).toBe(-1);
  expect(editor.tabIndex).toBe(3);
  expect(editor.form).toBe(form);
  expect(reference.form).toBe(form);
  expect(new FormData(form).getAll("query")).toEqual(["reference"]);
  view.rerender(<Editors active={false}/>);
  expect(label.control).toBe(reference);
  expect(editor.form).toBeNull();
});
