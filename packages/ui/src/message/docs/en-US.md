# Message

Preview an inline notification or save a draft to show a temporary success message.

[Function call example](../example/demos/MessageBasicService.en-US.tsx)

Use `loading` to show a spinner and `overlay` to block interaction behind the message. The ordinary component and service honor `duration`; `Message.loading()` stays open until closed unless a duration is supplied. Choose `default`, `standard`, `text`, `outline`, or `tonal` independently of status.

Set `position` to `top` (default), `center`, or `bottom` to place a floating message. The default `duration` is 3000 milliseconds. Use 0 to keep the message open until dismissed. For `Message.Component`, pass a CSS selector or HTML element to `popupContainer` to select a mount target, or pass `false` to render inline.

A portaled `Message.Component` follows the nearest `dir` at its original location. Changing that direction updates an open message. Pass `dir="rtl"` or `dir="ltr"` to set the direction on an individual message.

Floating messages follow the active popup levels in their document. For example, calling `Message.loading()` while a high-z-index dialog is open places the message above that dialog. Pass `overlay: true` to block pointer interactions behind the message.

When service content reads React context, pass a provider component as `contextWrapper` in the message options. It receives the message as `children`. Messages in the same stack can use different providers. Updating the same ID keeps its provider unless you supply a replacement.

Clicking the close button or reaching the timeout calls the service message’s current `onOpenChange(false)` callback. Updating a message by ID can replace that callback. After the exit transition, `onClosed` receives the message ID.

The message service completes dismissal when `onClose` or `onClosed` throws or returns a rejected Promise. Other messages in the queue remain active, and the host is removed after the last message leaves. Errors are reported in the message’s document.

With `pauseOnHover: true`, moving the pointer over the message pauses its timer. Moving outside resumes the remaining time, including when the pointer enters an action rendered outside the message through a portal.

`Message.Component` forwards native `id`, `className`, `style`, `aria-*`, and handlers such as `onClick` to the visible `role="alert"` region. Updates reach that node in both inline and portal rendering. The service uses `id` to identify and update a queued message.

[Component usage example](../example/demos/MessageInline.en-US.tsx)

```ts
import { Message, type MessageProps, type MessageInstance } from "@maple-design/ui-react/message";
```

The example starts a business notification after the message opens. You can dismiss the message while that notification is still pending. The service reports thrown errors and rejected callback promises. [Open the lifecycle example](#components/message)
