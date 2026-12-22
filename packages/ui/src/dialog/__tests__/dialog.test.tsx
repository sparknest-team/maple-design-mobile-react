import { createPortal, flushSync } from "react-dom";
import { Activity, createRef, useState } from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { DialogComponent, type DialogInstance } from '../index'
import { Popup } from '../../popup'
import type { DialogBeforeClose } from '../useDialogActions'

afterEach(cleanup)

it.each([
  ["Dialog", DialogComponent, ".mp-popup__overlay"],
  ["Popup", Popup, ".mp-popup__overlay"],
] as const)("discards a %s backdrop press when the layer closes and reopens", (_name, Layer, selector) => {
  const clicked = vi.fn();
  const close = vi.fn();
  const layer = (open: boolean) => <Layer open={open} aria-label="Review"
    onClickOverlay={clicked} onOpenChange={close} />;
  const view = render(layer(true));
  const backdrop = document.querySelector(selector)!;

  fireEvent.pointerDown(backdrop);
  view.rerender(layer(false));
  view.rerender(layer(true));
  expect(document.querySelector(selector)).toBe(backdrop);
  fireEvent.click(backdrop);

  expect(clicked).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog", { name: "Review" })).toBeTruthy();

  fireEvent.pointerDown(backdrop);
  fireEvent.click(backdrop);
  expect(clicked).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});


it.each([false, true])("keeps a new opening created during confirmation (guarded=%s)", async guarded => {
  const ref = createRef<DialogInstance>();
  const confirm = vi.fn(), close = vi.fn();
  const guard: DialogBeforeClose | undefined = guarded ? () => Promise.resolve(true) : undefined;
  function Owner() {
    const [open, setOpen] = useState(true);
    const [title, setTitle] = useState("Original dialog");
    return <DialogComponent ref={ref} open={open} title={title} beforeClose={guard}
      onOpenChange={next => { close(next); setOpen(next); }}
      onConfirm={() => {
        confirm();
        if (title !== "Original dialog") return;
        flushSync(() => setOpen(false));
        flushSync(() => { setTitle("New dialog"); setOpen(true); });
      }} />;
  }
  render(<Owner />);
  await act(async () => { ref.current!.confirm(); });
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(close).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog", {name: "New dialog"})).toBeTruthy();

  await act(async () => { ref.current!.confirm(); });
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});

it("coalesces an imperative close called inside the confirm callback", () => {
  const ref = createRef<DialogInstance>();
  const events: string[] = [];
  render(<DialogComponent ref={ref} open
    onConfirm={() => { events.push("confirm"); ref.current!.close(); }}
    onOpenChange={open => events.push(String(open))} />);
  act(() => ref.current!.confirm());
  expect(events).toEqual(["confirm", "false"]);
  act(() => ref.current!.close());
  expect(events).toEqual(["confirm", "false", "false"]);
});

it.each([false, true])("applies consecutive instance commands with controlled=%s", controlled => {
  const ref = createRef<DialogInstance>();
  const events: string[] = [];
  render(<DialogComponent ref={ref} defaultOpen open={controlled ? true : undefined}
    onConfirm={() => events.push("confirm")} onCancel={() => events.push("cancel")}
    onOpenChange={next => events.push(String(next))} />);
  act(() => {
    ref.current!.confirm();
    ref.current!.cancel();
    ref.current!.close();
  });
  expect(events).toEqual(controlled
    ? ["confirm", "false", "cancel", "false", "false"]
    : ["confirm", "false"]);
});

it.each(["same document", "iframe"] as const)("preserves external focus when moving an open dialog to a %s", async destination => {
  const frame = destination === "iframe" ? document.createElement("iframe") : undefined;
  if (frame) document.body.append(frame);
  const owner = frame?.contentDocument ?? document;
  const target = owner.createElement("div");
  const external = owner.createElement("button");
  owner.body.append(target, external);
  const dialog = (container: HTMLElement | false) => <DialogComponent open title="Relocating dialog" popupContainer={container} lockScroll={false}/>;
  const view = render(dialog(false));
  try {
    await waitFor(() => expect(document.activeElement?.getAttribute("role")).toBe("dialog"));
    external.focus();
    expect(owner.activeElement).toBe(external);
    view.rerender(dialog(target));
    await act(async () => {});
    expect(target.querySelector('[role="dialog"]')).not.toBeNull();
    expect(owner.activeElement).toBe(external);
  } finally {
    view.unmount();
    target.remove();
    external.remove();
    frame?.remove();
  }
});

it("moves focus back to the relocated dialog when its focused content is replaced", async () => {
  const target = document.createElement("div");
  document.body.append(target);
  const dialog = (container: HTMLElement | false) => <DialogComponent open title="Moving draft" popupContainer={container}>
    {container === false && <input aria-label="Draft"/>}
  </DialogComponent>;
  const view = render(dialog(false));
  try {
    const draft = screen.getByRole("textbox", {name:"Draft"});
    await act(async () => draft.focus());
    expect(document.activeElement).toBe(draft);
    view.rerender(dialog(target));
    await waitFor(() => expect(document.activeElement).toBe(target.querySelector('[role="dialog"]')));
  } finally {
    view.unmount();
    target.remove();
  }
});

it('updates the direction of an open dialog without replacing its draft or changing focus', async () => {
  const target = document.createElement('aside')
  target.dir = 'ltr'
  document.body.append(target)
  try {
    const view = (dir?: string) => <section dir="rtl">
      <DialogComponent open title="Edit draft" popupContainer={target} dir={dir}>
        <input aria-label="Draft" defaultValue="Original" />
      </DialogComponent>
    </section>
    const { container, rerender } = render(view())
    const source = container.querySelector('section')!
    const panel = screen.getByRole('dialog', { name: 'Edit draft' })
    const surface = panel.closest<HTMLDivElement>('.mp-dialog__popup')!
    const field = screen.getByRole<HTMLInputElement>('textbox', { name: 'Draft' })
    expect(target.contains(panel)).toBe(true)
    expect(surface.dir).toBe('rtl')
    field.focus()
    fireEvent.change(field, { target: { value: 'Unsaved edits' } })
    source.dir = 'ltr'
    await waitFor(() => expect(surface.dir).toBe('ltr'))
    rerender(view('rtl'))
    expect(surface.dir).toBe('rtl')
    expect(screen.getByRole('dialog')).toBe(panel)
    expect(screen.getByRole('textbox')).toBe(field)
    expect(field.value).toBe('Unsaved edits')
    expect(document.activeElement).toBe(field)
  } finally { target.remove() }
})

it('focuses the dialog, confirms before closing and restores the opener', async () => {
  const events: unknown[] = []
  function Example() {
    const [open,setOpen] = useState(false)
    return <><button onClick={() => setOpen(true)}>Edit</button>
      <DialogComponent open={open} title="Edit draft" message="Save changes?" confirmButtonText="Save"
        onConfirm={e=>events.push(e.type)} onOpenChange={v=>{events.push(v);setOpen(v)}} onClosed={()=>events.push('closed')}/>
    </>
  }
  render(<Example/>)
  const opener = screen.getByRole('button',{name:'Edit'})
  opener.focus()
  await act(async()=>fireEvent.click(opener))
  const dialog = screen.getByRole('dialog',{name:'Edit draft'})
  expect(dialog.contains(document.activeElement)).toBe(true)
  await act(async()=>fireEvent.click(screen.getByRole('button',{name:'Save'})))
  expect(events).toEqual(['click',false,'closed'])
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(document.activeElement).toBe(opener)
})

it('routes Escape through the guard, disables repeated actions and permits retry after refusal', async () => {
  const guard = vi.fn<DialogBeforeClose>(()=>{})
  const onCancel=vi.fn()
  render(<DialogComponent defaultOpen title="Confirm" beforeClose={guard} cancelButtonText="Keep" onCancel={onCancel}/>)
  const dialog=screen.getByRole('dialog')
  fireEvent.keyDown(dialog,{key:'Escape'})
  expect(guard.mock.calls[0][0].action).toBe('close')
  expect(guard.mock.calls[0][2].event?.type).toBe('keydown')
  expect(dialog.getAttribute('aria-busy')).toBe('true')
  const cancel=screen.getByRole('button',{name:'Keep'})
  expect(cancel.hasAttribute('disabled')).toBe(true)
  await act(async()=>guard.mock.calls[0][1](false))
  fireEvent.click(cancel)
  expect(guard.mock.calls[1][0].action).toBe('cancel')
  await act(async()=>guard.mock.calls[1][1](true))
  expect(onCancel).toHaveBeenCalledOnce()
  expect(screen.queryByRole('dialog')).toBeNull()
})

it.each([false, true])('only consumes Escape while still open in the same batch (controlled=%s)', controlled => {
  const escape = vi.fn(), changed = vi.fn()
  render(<DialogComponent {...(controlled ? {open: true} : {defaultOpen: true})}
    title="Review" onKeyEscape={escape} onOpenChange={changed} />)
  const panel = screen.getByRole('dialog', {name: 'Review'})
  const keys = [0, 1].map(() => new KeyboardEvent('keydown', {key: 'Escape', bubbles: true, cancelable: true}))

  act(() => { for (const key of keys) fireEvent(panel, key) })

  expect(keys.map(key => key.defaultPrevented)).toEqual([true, controlled])
  expect(escape).toHaveBeenCalledTimes(controlled ? 2 : 1)
  expect(changed.mock.calls).toEqual(controlled ? [[false], [false]] : [[false]])
})

it('ignores a native backdrop activation after a same-batch instance close', () => {
  const ref = createRef<DialogInstance>(), clicked = vi.fn(), changed = vi.fn()
  render(<DialogComponent ref={ref} defaultOpen title="Review" onClickOverlay={clicked} onOpenChange={changed} />)
  const backdrop = document.querySelector('.mp-popup__overlay')!

  act(() => {
    fireEvent.pointerDown(backdrop)
    ref.current!.close()
    fireEvent.click(backdrop)
  })

  expect(clicked).not.toHaveBeenCalled()
  expect(changed).toHaveBeenCalledExactlyOnceWith(false)
})

it('preserves a controlled dialog until its owner accepts and exposes an unguarded close', async () => {
  const ref=createRef<DialogInstance>(), change=vi.fn(), guard=vi.fn<DialogBeforeClose>(()=>{})
  const view=render(<DialogComponent ref={ref} open beforeClose={guard} onOpenChange={change} aria-label="Options"
    title={<strong>More options</strong>} footer={false}/>)
  act(()=>{ref.current!.confirm();ref.current!.close()})
  expect(guard.mock.calls[0][2].signal.aborted).toBe(true)
  expect(change).toHaveBeenCalledExactlyOnceWith(false)
  expect(screen.getByRole('dialog',{name:'Options'})).toBeTruthy()
  await act(async()=>view.rerender(<DialogComponent open={false}/>))
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('drags only from the title, tracks the initiating pointer, and resets on fullscreen', () => {
  const view=render(<DialogComponent open draggable title="Move draft" />)
  const panel=screen.getByRole('dialog')
  const title=screen.getByText('Move draft')
  function pointer(target: EventTarget,type: string,x: number,y: number,id=1) {
    const event=new MouseEvent(type,{clientX:x,clientY:y,button:0,bubbles:true,cancelable:true})
    Object.assign(event,{pointerId:id,isPrimary:true})
    fireEvent(target as HTMLElement,event)
  }
  pointer(screen.getByRole('button',{name:'Close dialog'}),'pointerdown',20,20)
  pointer(document,'pointermove',30,40)
  expect(panel.style.transform).toBe('')
  pointer(title,'pointerdown',20,20)
  pointer(document,'pointermove',100,100,2)
  expect(panel.style.transform).toBe('')
  pointer(document,'pointermove',40,50)
  expect(panel.style.transform).toBe('translate(20px, 30px)')
  pointer(document,'pointercancel',40,50)
  pointer(document,'pointermove',100,100)
  expect(panel.style.transform).toBe('translate(20px, 30px)')
  view.rerender(<DialogComponent open draggable fullscreen title="Move draft" />)
  expect(panel.style.transform).toBe('')
})


it("waits for the effective longest transition when a shorter opacity overrides all", async () => {
  const opened = vi.fn(), closed = vi.fn();
  const tree = (open: boolean) => <DialogComponent open={open} title="Review" unmountOnClose
    dialogAnimationName="panel-motion"
    dialogStyle={{transitionProperty:"all, opacity", transitionDuration:"2s, 100ms", transitionDelay:"0s"}}
    onOpened={opened} onClosed={closed}/>;
  const view = render(tree(true));
  const panel = screen.getByRole("dialog", {name:"Review"});
  const end = (propertyName: string) => {
    const event = new Event("transitionend", {bubbles:true});
    Object.defineProperty(event, "propertyName", {value:propertyName});
    fireEvent(panel, event);
  };
  expect(panel.classList.contains("panel-motion-enter-from")).toBe(true);
  await waitFor(() => expect(panel.classList.contains("panel-motion-enter-from")).toBe(false));
  end("opacity");
  expect(opened).not.toHaveBeenCalled();
  end("transform");
  expect(opened).toHaveBeenCalledOnce();

  view.rerender(tree(false));
  await waitFor(() => expect(panel.classList.contains("panel-motion-leave-to")).toBe(true));
  end("opacity");
  expect(closed).not.toHaveBeenCalled();
  expect(panel.isConnected).toBe(true);
  end("transform");
  await waitFor(() => expect(panel.isConnected).toBe(false));
  expect(closed).toHaveBeenCalledOnce();
});

it("waits for an opacity-only custom dialog transition", async () => {
  const opened = vi.fn();
  render(<DialogComponent open title="Review" dialogAnimationName="panel-motion"
    dialogStyle={{transitionProperty:"opacity", transitionDuration:"1s", transitionDelay:"0s"}} onOpened={opened}/>);
  const panel = screen.getByRole("dialog", {name:"Review"});
  expect(panel.classList.contains("panel-motion-enter-from")).toBe(true);
  await waitFor(() => expect(panel.classList.contains("panel-motion-enter-from")).toBe(false));
  expect(opened).not.toHaveBeenCalled();
  const event = new Event("transitionend", {bubbles:true});
  Object.defineProperty(event, "propertyName", {value:"opacity"});
  fireEvent(panel, event);
  expect(opened).toHaveBeenCalledOnce();
});

it("animates the backdrop independently without flashing while a longer panel leave finishes", async () => {
  const closed = vi.fn();
  const style = document.createElement("style");
  style.textContent =
    ".scrim-motion-leave-active { transition-property: opacity; transition-duration: 60ms; }" +
    ".panel-motion-leave-active { transition-property: opacity; transition-duration: 500ms; }";
  document.head.append(style);
  const tree = (open: boolean) => (
    <DialogComponent
      open={open}
      title="Review"
      overlayAnimationName="scrim-motion"
      dialogAnimationName="panel-motion"
      onClosed={closed}
    />
  );
  const view = render(tree(true));
  try {
    const panel = screen.getByRole("dialog", { name: "Review" });
    const surface = panel.closest<HTMLElement>(".mp-dialog__popup")!;
    const backdrop = surface.querySelector<HTMLElement>(".mp-popup__overlay")!;
    view.rerender(tree(false));
    await waitFor(() => expect(panel.classList.contains("panel-motion-leave-to")).toBe(true));
    expect(surface.classList.contains("scrim-motion-leave-active")).toBe(false);
    expect(backdrop.classList.contains("scrim-motion-leave-active")).toBe(true);

    const end = (target: Element) => {
      const event = new Event("transitionend", { bubbles: true });
      Object.defineProperty(event, "propertyName", { value: "opacity" });
      fireEvent(target, event);
    };
    end(backdrop);
    expect(backdrop.style.display).toBe("none");
    expect(surface.style.display).toBe("");
    expect(closed).not.toHaveBeenCalled();

    end(panel);
    await waitFor(() => expect(surface.style.display).toBe("none"));
    expect(closed).toHaveBeenCalledOnce();
  } finally {
    view.unmount();
    style.remove();
  }
});

it("allows confirmation after hiding and restoring a dialog with a pending guard", async () => {
  const guard = vi.fn<DialogBeforeClose>(() => {});
  const confirm = vi.fn();
  function dialog(mode: "visible" | "hidden") {
    return <Activity mode={mode}><DialogComponent defaultOpen beforeClose={guard} onConfirm={confirm}
      title="Archive draft" confirmButtonText="Archive"/></Activity>;
  }
  const view = render(dialog("visible"));
  fireEvent.click(screen.getByRole("button", {name:"Archive"}));
  const [,finishFirst,first] = guard.mock.calls[0];
  expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBe("true");
  view.rerender(dialog("hidden"));
  expect(first.signal.aborted).toBe(true);
  view.rerender(dialog("visible"));
  expect(screen.getByRole("dialog").hasAttribute("aria-busy")).toBe(false);
  fireEvent.click(screen.getByRole("button", {name:"Archive"}));
  await act(async () => finishFirst(true));
  expect(confirm).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBe("true");
  await act(async () => guard.mock.calls[1][1](true));
  expect(confirm).toHaveBeenCalledOnce();
});

it("starts a drag only when the native pointer reaches the dialog header", () => {
  const title = <><span>Drag handle</span>{createPortal(<button>External action</button>, document.body)}</>;
  const view = render(<DialogComponent open draggable title={title}/>);
  const panel = screen.getByRole("dialog");
  function pointer(target: Element | Document, type: string, x: number) {
    const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: 10, button: 0 });
    Object.assign(event, { pointerId: 3, isPrimary: true });
    fireEvent(target, event);
    return event;
  }
  const external = pointer(screen.getByText("External action"), "pointerdown", 10);
  pointer(document, "pointermove", 40);
  expect(external.defaultPrevented).toBe(false);
  expect(panel.style.transform).toBe("");
  pointer(screen.getByText("Drag handle"), "pointerdown", 10);
  pointer(document, "pointermove", 40);
  expect(panel.style.transform).toBe("translate(30px, 0px)");
  const header = panel.querySelector<HTMLElement>(".mp-dialog__title")!;
  header.hasPointerCapture = () => true;
  const release = vi.fn(() => { throw new DOMException("Pointer is no longer active", "NotFoundError"); });
  header.releasePointerCapture = release;
  view.rerender(<DialogComponent open draggable fullscreen title={title}/>);
  expect(release).toHaveBeenCalledWith(3);
  pointer(document, "pointermove", 70);
  expect(panel.style.transform).toBe("");
  view.rerender(<DialogComponent open draggable title={title}/>);
  pointer(screen.getByText("Drag handle"), "pointerdown", 10);
  pointer(document, "pointermove", 20);
  expect(panel.style.transform).toBe("translate(10px, 0px)");
});

it("resolves signed integer offsets and restores the requested size after fullscreen", () => {
  const view = render(<DialogComponent open alignCenter={false} width="+320" top="-12"/>);
  const panel = screen.getByRole("dialog");
  expect(panel.style.width).toBe("320px");
  expect(panel.style.top).toBe("-12px");
  view.rerender(<DialogComponent open fullscreen alignCenter={false} width="+320" top="-12"/>);
  expect(panel.style.width).toBe("");
  expect(panel.style.top).toBe("");
  view.rerender(<DialogComponent open alignCenter={false} width="75%" top={-2.5}/>);
  expect(panel.style.width).toBe("75%");
  expect(panel.style.top).toBe("-2.5px");
});

it("restores focus to the actual opener inside nested shadow roots", async () => {
  const host = document.createElement("div");
  const innerHost = document.createElement("div");
  const opener = document.createElement("button");
  const root = host.attachShadow({ mode: "open" });
  const innerRoot = innerHost.attachShadow({ mode: "open" });
  root.append(innerHost);
  innerRoot.append(opener);
  document.body.append(host);
  try {
    opener.focus();
    expect(document.activeElement).toBe(host);
    expect(innerRoot.activeElement).toBe(opener);
    render(<DialogComponent defaultOpen title="Review changes" confirmButtonText="Save changes" />);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("dialog")));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(innerRoot.activeElement).toBe(opener));
    expect(document.activeElement).toBe(host);
  } finally {
    host.remove();
  }
});

it("retires the current drag when the dialog moves to another document", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const owner = frame.contentDocument!;
  const tree = (container: HTMLElement | false) => <DialogComponent open draggable lockScroll={false}
    popupContainer={container} title={<span data-handle>Drag address</span>}/>;
  const view = render(tree(false));
  const pointer = (target: Element | Document, type: string, x: number) => {
    const event = new MouseEvent(type, { bubbles:true, cancelable:true, button:0, clientX:x });
    Object.assign(event, {pointerId:3, isPrimary:true});
    fireEvent(target, event);
  };
  try {
    const panel = screen.getByRole("dialog");
    const handle = panel.querySelector("[data-handle]")!;
    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 30);
    expect(panel.style.transform).toBe("translate(20px, 0px)");
    view.rerender(tree(owner.body));
    await act(async () => {});
    expect(owner.body.contains(panel)).toBe(true);
    pointer(document, "pointermove", 80);
    expect(panel.style.transform).toBe("translate(20px, 0px)");
    pointer(handle, "pointerdown", 50);
    pointer(owner, "pointermove", 80);
    expect(panel.style.transform).toBe("translate(50px, 0px)");
  } finally {
    view.unmount();
    frame.remove();
  }
});

it("toggles mp-dialog--flush modifier when flush is enabled", () => {
  const view = render(<DialogComponent open popupContainer={false} title="Settings">Rows</DialogComponent>);
  const panel = screen.getByRole("dialog");
  expect(panel.classList.contains("mp-dialog--flush")).toBe(false);
  view.rerender(<DialogComponent open popupContainer={false} title="Settings" flush>Rows</DialogComponent>);
  expect(panel.classList.contains("mp-dialog--flush")).toBe(true);
});
