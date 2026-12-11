import { createRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form, type FormInstance } from "../index";
import * as scrolling from "../scroll";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("scrolls to the first or last rendered invalid item, also for numeric field names", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  const model = {"10":"", "2":""};
  const tree = (mode: "start" | "end") => <Form model={model} ref={ref} scrollToError={mode} scrollToErrorOffsetY="12px">
    {["10","2"].map(field => <Form.Item field={field} key={field} required />)}
  </Form>;
  const view = render(tree("start"));
  await act(async () => { await ref.current!.validate(); });
  expect(positions.mock.calls[0][0].dataset.field).toBe("10");
  expect(positions.mock.calls[0][1]).toBe(12);
  view.rerender(tree("end"));
  await act(async () => { await ref.current!.validate(); });
  expect(positions.mock.calls[1][0].dataset.field).toBe("2");
  await act(async () => { await ref.current!.validateField("10"); });
  expect(positions.mock.calls[2][0].dataset.field).toBe("10");
  const eligible = positions.mock.calls[2][2];
  expect(eligible()).toBe(true);
  act(() => ref.current!.clearValidate("10"));
  expect(eligible()).toBe(false);
});

it("preserves an explicit scroll requested from the validation callback", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  render(<Form ref={ref} scrollToError="start" model={{first:"",second:"x"}}>
    <Form.Item field="first" required/><Form.Item field="second"/>
  </Form>);
  await act(async () => { await ref.current!.validate(() => ref.current!.scrollToField("second")); });
  expect(positions.mock.calls.map(call => call[0].dataset.field)).toEqual(["second"]);
});

it("uses the nearest scroll container and its existing scroll position under reduced motion", async () => {
  const ref = createRef<FormInstance>();
  const view = render(<div style={{overflowY:"auto"}}><Form ref={ref} scrollToErrorOffsetY="9px"><Form.Item field="field"/></Form></div>);
  const scroller = view.container.firstElementChild as HTMLElement;
  const item = scroller.querySelector<HTMLElement>("[data-field]")!;
  scroller.scrollTop = 20;
  scroller.scrollTo = vi.fn();
  vi.spyOn(scroller, "getBoundingClientRect").mockReturnValue({top:25} as DOMRect);
  vi.spyOn(item, "getBoundingClientRect").mockReturnValue({top:125} as DOMRect);
  vi.stubGlobal("matchMedia", () => ({matches:true}));
  try {
    ref.current!.scrollToField("field");
    await vi.waitFor(() => expect(scroller.scrollTo).toHaveBeenCalledWith(0,111));
  } finally { vi.unstubAllGlobals(); }
});

it("positions registered portal fields and ignores a superseded lookup from a custom controller", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  const remote = document.createElement("div");
  document.body.append(remote);
  let redirect = false;
  const error = {field:"remote", label:"Remote", value:"", message:"Required", type:"required", isRequiredError:true};
  function Custom() {
    const register = Form.useForm().form!.registerField;
    useLayoutEffect(() => register({
      field:"remote", validate:async () => error, clearValidate() {}, resetField() {},
      getElement() {
        if (redirect) {
          redirect = false;
          ref.current!.scrollToField("local");
        }
        return remote;
      },
    }), [register]);
    return null;
  }
  try {
    render(<Form ref={ref} scrollToError="start"><Custom/><Form.Item field="local"/></Form>);
    ref.current!.scrollToField("remote");
    expect(positions.mock.calls[0][0]).toBe(remote);
    expect(positions.mock.calls[0][2]()).toBe(true);
    redirect = true;
    await act(async () => { await ref.current!.validate(); });
    expect(positions.mock.calls.map(([node]) => node === remote ? "remote" : node.dataset.field))
      .toEqual(["remote", "local"]);
    redirect = true;
    ref.current!.scrollToField("remote");
    expect(positions.mock.calls).toHaveLength(3);
    expect(positions.mock.calls[2][0].dataset.field).toBe("local");
  } finally {
    remote.remove();
  }
});

it("scrolls the first registered duplicate inside its portal's own scroll container", async () => {
  const ref = createRef<FormInstance>();
  const host = document.createElement("div");
  host.style.overflowY = "auto";
  document.body.append(host);
  host.scrollTop = 30;
  host.scrollTo = vi.fn();
  vi.stubGlobal("matchMedia", () => ({matches:true}));
  const tree = (order: string[]) => <Form ref={ref} scrollToErrorOffsetY="10px">
    {createPortal(order.map(key => <Form.Item field="code" key={key} data-row={key}/>), host)}
  </Form>;
  try {
    const view = render(tree(["a", "b"]));
    view.rerender(tree(["b", "a"]));
    vi.spyOn(host, "getBoundingClientRect").mockReturnValue({top: 20} as DOMRect);
    for (const row of host.querySelectorAll<HTMLElement>("[data-row]")) {
      vi.spyOn(row, "getBoundingClientRect").mockReturnValue({top: row.dataset.row === "a" ? 125 : 225} as DOMRect);
    }
    ref.current!.scrollToField("code");
    await vi.waitFor(() => expect(host.scrollTo).toHaveBeenCalledWith(0, 125));
  } finally {
    host.remove();
    vi.unstubAllGlobals();
  }
});

it("measures after the form's feedback transitions and cancels pending measurement on unmount", async () => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", () => ({matches:true}));
  try {
    const ref = createRef<FormInstance>();
    const view = render(<div style={{overflowY:"auto"}}><Form ref={ref}>
      <div className="mp-form-details__message-leave-active"
        style={{transitionProperty:"opacity", transitionDuration:"500ms", transitionDelay:"-100ms"}}/>
      <Form.Item field="price"/>
    </Form></div>);
    const scroller = view.container.firstElementChild as HTMLElement;
    scroller.scrollTo = vi.fn();
    const node = scroller.querySelector<HTMLElement>("[data-field]")!;
    const measure = vi.spyOn(node, "getBoundingClientRect").mockReturnValue({top:120} as DOMRect);
    ref.current!.scrollToField("price");
    await vi.advanceTimersByTimeAsync(300);
    expect(measure).not.toHaveBeenCalled();
    measure.mockReturnValue({top:80} as DOMRect);
    await vi.advanceTimersByTimeAsync(200);
    expect(scroller.scrollTo).toHaveBeenCalledExactlyOnceWith(0,80);
    ref.current!.scrollToField("price");
    await vi.advanceTimersByTimeAsync(40);
    view.unmount();
    await vi.advanceTimersByTimeAsync(500);
    expect(measure).toHaveBeenCalledTimes(1);
  } finally {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  }
});
