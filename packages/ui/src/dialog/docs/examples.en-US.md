With `draggable` enabled, title inputs, textareas, buttons, links with `href` and editable content retain native pointer behavior and do not start a drag. The ordinary title area remains draggable. In non-centered mode, numeric `top={0}` is supported just like the string `'0px'`.

### Description

Use `<MpDialog>` for component usage and explicit `Dialog.*` methods for functional usage. Both forms share one configuration model. Callable `Dialog(...)` is not supported.

The sections below follow the same order as the controls in the mobile preview.

## Basic examples

### Basic Usage

Component dialogs show the top-right close button by default.

<demo src="../example/demos/DialogDemo.en-US.tsx"></demo>

## Invocation and content

### Function Calls

<demo src="../example/demos/Service.en-US.tsx"></demo>

### Alert Dialog

<demo src="../example/demos/Alert.en-US.tsx"></demo>

### Confirm Box

The component version uses the same `status="warning"`.

<demo src="../example/demos/Confirm.en-US.tsx"></demo>

### Semantic Messages

<demo src="../example/demos/Messages.en-US.tsx"></demo>

### Dialog Form

Use a component dialog for complex forms and validate from `beforeClose`.

<demo src="../example/demos/Form.en-US.tsx"></demo>

### Dialog sizing overview

Open one dialog at a time to compare widths, fullscreen layouts and long-content boundaries; close the current dialog before opening another layout.

#### long content

The sections on the left follow the same order as the controls in the mobile preview.

### Component usage

Component dialogs display the top-right close button by default.

```tsx
const [open, setOpen] = useState(false);

return (
  <>
    <MpButton status="warning" block onClick={() => setOpen(true)}>Component invocation</MpButton>
    <MpDialog open={open} onOpenChange={setOpen} title="Title" message="Dialog content" />
  </>
);
```

### Asynchronous closing

`beforeClose({ action }, done, context)` can return a boolean/Promise or invoke `done()` to control closing. Functional calls return a Promise augmented with `close()` and `update()`.

```ts
const instance = Dialog.open({
  message: "Submitting",
  // Functional calls default to simple: true, closable: false
  beforeClose({ action }, done) {
    if (action !== "confirm") return done();
    submit().then(() => done());
  },
});

instance.update({ message: "Submitted" });
const action = await instance; // 'confirm' | 'cancel' | 'close'
```

Component dialogs also support `beforeClose` and button loading.

```tsx
<MpDialog open={open} onOpenChange={setOpen} title="Title" message="Dialog content" beforeClose={beforeClose} />
```

### Service calls

```ts
Dialog.open("Dialog content");
const instance = Dialog.open({ title: "Title", message: "Dialog content" });
instance.update({ title: "Updated title" });

const action = await Dialog.open("Dialog content");
Dialog.open({ message: "Dialog content", confirmButton: false, cancelButton: false });
```

### Alert preset

```ts
Dialog.alert({ title: "Notice", message: "Dialog content", status: "info" });
```

### Confirmation preset

```ts
await Dialog.confirm({ title: "Confirm action", message: "Proceed with this action?" });
await Dialog.confirm({
  title: "Destructive action",
  message: "Deletion is permanent. Continue?",
  confirmButtonProps: { variant: "default", status: "danger" },
});
```

Component confirmation dialogs use the same `status="warning"`.

### Status presets

```ts
Dialog.info({ title: "Information", message: "General notice" });
Dialog.success({ title: "Success", message: "Operation succeeded" });
Dialog.warning({ title: "Warning", message: "Confirm before continuing" });
Dialog.error({ title: "Error", message: "Operation failed" });
```

### Form validation in dialog

Use a component dialog for complex forms and run validation inside `beforeClose`.

```tsx
<MpDialog open={open} onOpenChange={setOpen} title="Dialog form" beforeClose={beforeClose}>
  <MpForm ref={formRef} model={formData}>...</MpForm>
</MpDialog>
```

### Footer customization

```tsx
<MpDialog
  open={open}
  onOpenChange={setOpen}
  footer={({ close, cancel, confirm }) => (
    <>
      <MpButton variant="text" onClick={() => close()}>Close</MpButton>
      <MpButton variant="text" onClick={() => cancel()}>Cancel</MpButton>
      <MpButton status="primary" onClick={() => confirm()}>Confirm</MpButton>
    </>
  )}
/>
```

### Button labels

The confirm button defaults to Button's `primary` status and solid `default` variant, while the cancel button uses `default` status and `outline` variant; override `status` or `variant` through `confirmButtonProps` / `cancelButtonProps`.

```tsx
<MpDialog open={open} onOpenChange={setOpen} confirmButtonText="Continue" cancelButtonText="Exit" />
```

### Layout presets

Demonstrates custom width, simple mode, draggable, and fullscreen dialogs in sequence.

```tsx
<MpDialog open={open} onOpenChange={setOpen} width={320} />
<MpDialog open={simpleOpen} onOpenChange={setSimpleOpen} simple />
<MpDialog open={draggableOpen} onOpenChange={setDraggableOpen} draggable />
<MpDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen />
```

### Advanced options

Demonstrates hidden footer, hidden title, custom body styling, and unmount-on-close behavior.

```tsx
<MpDialog open={open} onOpenChange={setOpen} footer={false} />
<MpDialog open={hideTitleOpen} onOpenChange={setHideTitleOpen} hideTitle aria-label="Title" />
<MpDialog open={customBodyOpen} onOpenChange={setCustomBodyOpen} bodyClass="custom-body" bodyStyle={{ padding: 0 }} />
<MpDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose />
```

### Programmatic dialog target

Function calls honor `popupContainer` from explicit configuration or `setDefaultOptions`, reusing the component's selector/HTMLElement resolution and missing/invalid-selector fallback to `body`. The default targets `body`; `false` renders inline in the service's own `body` host. `handle.update({ popupContainer })` moves the same dialog and preserves content state and app context. Closing removes portaled content and its service host independently of notification callback results. A custom container controls DOM attachment; layout still follows Dialog positioning and its containing block.

<demo src="../example/demos/DialogServiceContainer.en-US.tsx"></demo>

## Sizing and layout

### Dialog sizing and long content

Open one dialog at a time to compare widths, fullscreen layouts and long-content boundaries.

```tsx
<MpDialog open={open} onOpenChange={setOpen} bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
  {Array.from({ length: 12 }, (_, index) => (
    <p key={index}>{index + 1}. Scrollable long content</p>
  ))}
</MpDialog>
```

<demo src="../example/demos/SizeComparison.en-US.tsx"></demo>

## Interaction and customization

### Dragging sessions

Title dragging is controlled only by the initiating primary pointer. Disabling `draggable`, closing, entering fullscreen, losing pointer capture or owner-window focus, deactivation and unmount all end the gesture and release listeners and capture. Reenabling requires a new gesture; the previous pointer cannot resume it. Disabling preserves the current offset; fullscreen and the existing post-close reset restore defaults. Listeners belong to the title element's document.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content, titles and action spacing use logical start/end. External popovers inherit their source direction. Closing, confirmation, cancellation and uncommitted state are unchanged by direction switches.

<demo src="../example/demos/Draggable.en-US.tsx"></demo>

### Custom Footer

<demo src="../example/demos/Footer.en-US.tsx"></demo>

### Header and footer dividers

Open the panel and toggle the two switches independently. Both dividers start off.

<demo src="../example/demos/Dividers.en-US.tsx"></demo>

### Custom Button Text

The confirm button defaults to Button's `primary` status and solid `default` variant. The cancel button uses the `default` status and `outline` variant. Override either through `confirmButtonProps` or `cancelButtonProps`.

<demo src="../example/demos/Labels.en-US.tsx"></demo>

### Advanced Props

The preview demonstrates hidden footer, hidden title, custom body, and unmount-on-close behavior.

<demo src="../example/demos/Advanced.en-US.tsx"></demo>

## Async actions and closing

### Async Close

`beforeClose` supports boolean/Promise results and the `done` callback. Functional calls default to `simple: true` and `closable: false`.

<demo src="../example/demos/AsyncClose.en-US.tsx"></demo>

### Before hooks and callback compatibility

`beforeClose({ action }, done, context)` intercepts dismissal actions.

A before hook that only logs synchronously must explicitly `return true`; synchronous `undefined` means callback completion is still pending. Async callbacks returning `Promise<void>` without calling `done` complete on Promise resolution.

Awaited `beforeClose` hooks show loading feedback and `aria-busy`. Rejection or failure restores interaction; repeated input does not start the same operation again. Ordinary event return Promises do not participate in loading.

Programmatic notification callbacks do not control task completion. Service selection/closing results settle independently of callback errors, and closing completion always releases the owned host. Exceptions still propagate; returned Promises do not control loading or closing.

<demo src="../example/demos/DialogGuardProtocol.en-US.tsx"></demo>

Promise and `done` share a single completion state: `false` / `done(false)` rejects; `true` / `done()` allows; a resolved `Promise<void>` allows. The first completion wins. Errors emit `onGuardError`; cancellation/unmount invalidates late completion. Synchronous `void` retains the callback protocol and waits for `done` on these close/confirm guards.

Cancellable hooks use `(payload, done, context)`: closure payloads contain `{ action }`, change/commit payloads contain `{ value, previousValue }`, and Popup uses `{ reason }`. `context` provides `signal` and an optional original `event`. Return a boolean/Promise, or call `done()` / `done(false)`. Synchronous `void` waits for `done`; `Promise<void>` allows the operation. First completion wins. Pending state controls loading/disabled automatically. Cancellation invalidates stale results. Button refs are not exposed.
