Signature component based on `Canvas`.

## Basic examples

### Basic Usage

Get the data url of the canvas through the component method `confirm`. When the canvas is empty, you will get the `empty string`.

<demo src="../example/demos/SignatureBasic.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Customization and slots

### Custom Style

You can customize the signature style through `strokeStyle` and `lineWidth`. The default `strokeStyle` is `currentColor`, which will inherit the text color, so you can also set the color through `css color`.

<demo src="../example/demos/SignatureCustom.en-US.tsx"></demo>

## Drawing sessions

### Writing-session cancellation

A stroke belongs to its initiating single touch identifier. Extra contacts do not restart it; moves/end events from unrelated contacts and events older than the current start cannot take it over. Native `touchcancel`, reset, `Activity` deactivation, unmount, owner-window blur, a hidden owner document, and the existing resize reset end an active session exactly once. Ordinary release also emits one `onEnd`; cleanup without a stroke does not manufacture an event. After cancellation/reactivation, moving an old contact cannot resume writing: a fresh `touchstart` is required.

`onEnd` means interaction ended, including cancellation; it is not a save/validation task. Cancellation retains already drawn ink, while explicit reset clears it before notifying `onEnd`. Ordinary event handler return Promises are not awaited. The demo schedules business-owned reset/pause from an `onStart` notification and clears its timer when the session ends; it does not dispatch fake browser cancellation events.

<demo src="../example/demos/SignatureLifecycle.en-US.tsx"></demo>
