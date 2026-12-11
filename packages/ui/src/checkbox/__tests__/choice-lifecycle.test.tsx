import { Activity } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Checkbox from "..";
import Radio from "../../radio";

afterEach(cleanup);

it.each([
  ["checkbox", "throw"], ["checkbox", "reject"], ["radio", "throw"], ["radio", "reject"],
] as const)("reports a %s group load-error callback %s and recovers with a new loader", async (kind,failure) => {
  const unavailable = new Error("Candidate source unavailable");
  const observerError = new Error("Load-error callback failed");
  const reportError = vi.fn();
  const load = vi.fn().mockRejectedValue(unavailable);
  const recover = vi.fn().mockResolvedValue(["Recovered"]);
  const onLoadError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  const onValueChange = vi.fn();
  const draw = (options: typeof load) => kind === "checkbox"
    ? <Checkbox.Group options={options} onLoadError={onLoadError} onValueChange={onValueChange}/>
    : <Radio.Group options={options} onLoadError={onLoadError} onValueChange={onValueChange}/>;
  vi.stubGlobal("reportError",reportError);
  try {
    const view = render(draw(load));
    await act(async()=>{});
    expect(onLoadError).toHaveBeenCalledExactlyOnceWith(unavailable);
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);
    view.rerender(draw(recover));
    fireEvent.click(await screen.findByRole(kind,{name:"Recovered"}));
    expect(onValueChange.mock.calls).toEqual(kind === "checkbox" ? [[["Recovered"]]] : [["Recovered"]]);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each(["checkbox", "radio"] as const)("pauses a %s group loader in read-only mode and keeps the latest controlled choice", async kind => {
  const changes = vi.fn();
  const jobs: { signal: AbortSignal; resolve: (options: string[]) => void }[] = [];
  const load = (_query: string, { signal }: { signal: AbortSignal }) =>
    new Promise<string[]>(resolve => jobs.push({ signal, resolve }));

  function view(readOnly: boolean, value: string) {
    return kind === "checkbox"
      ? <Checkbox.Group readOnly={readOnly} value={[value]} options={load} onValueChange={changes} />
      : <Radio.Group readOnly={readOnly} value={value} options={load} onValueChange={changes} />;
  }

  const field = render(view(true, "old"));
  await act(async () => {});
  expect(jobs).toHaveLength(0);
  await act(async () => field.rerender(view(false, "old")));
  expect(jobs).toHaveLength(1);
  field.rerender(view(true, "new"));
  expect(jobs[0].signal.aborted).toBe(true);
  await act(async () => jobs[0].resolve(["old"]));
  expect(screen.queryByRole(kind)).toBeNull();
  await act(async () => field.rerender(view(false, "new")));
  expect(jobs).toHaveLength(2);
  await act(async () => jobs[1].resolve(["old", "new"]));
  expect((screen.getByRole(kind, { name: "new" }) as HTMLInputElement).checked).toBe(true);
  expect((screen.getByRole(kind, { name: "old" }) as HTMLInputElement).checked).toBe(false);
  field.rerender(view(true, "new"));
  expect(jobs[1].signal.aborted).toBe(false);
  expect(changes).not.toHaveBeenCalled();
});

it.each(["checkbox", "radio"] as const)("drops a held Space when an %s resumes from Activity", kind => {
  const changed = vi.fn();
  function view(mode: "hidden" | "visible") {
    return <Activity mode={mode}>{kind === "checkbox"
      ? <Checkbox aria-label="Dispatch" onValueChange={changed} />
      : <Radio aria-label="Dispatch" onValueChange={changed} />}</Activity>;
  }

  const field = render(view("visible"));
  const input = screen.getByRole(kind, { name: "Dispatch" }) as HTMLInputElement;
  act(() => input.focus());
  fireEvent.keyDown(input, { key: " " });
  field.rerender(view("hidden"));
  field.rerender(view("visible"));
  expect(screen.getByRole(kind, { name: "Dispatch" })).toBe(input);
  fireEvent.keyUp(input, { key: " " });
  expect(changed).not.toHaveBeenCalled();
  expect(input.checked).toBe(false);
  fireEvent.keyDown(input, { key: " " });
  fireEvent.keyUp(input, { key: " " });
  expect(changed).toHaveBeenCalledExactlyOnceWith(true);
  expect(input.checked).toBe(true);
});
