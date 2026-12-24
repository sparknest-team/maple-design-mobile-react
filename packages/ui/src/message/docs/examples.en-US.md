`duration` controls display time; `0` keeps the message open, and only finite positive values schedule automatic closing. Hover preserves remaining time, while deactivation or unmounting cancels the old timer. Displays lightweight, nonmodal global feedback without locking scrolling or blocking page interaction.

## Basic examples

### Function Calls

`duration` is measured in milliseconds, and `0` keeps the message open. Updating a message with the same `id` restarts its timer, and `Message.clear(position)` clears messages at a given position.

<demo src="../example/demos/MessageBasicService.en-US.tsx"></demo>

## Appearance and states

### Statuses

The standard statuses are `default / primary / info / success / warning / danger`. The convenience method is named `error`, while the component receives `status="danger"`. Call `Message(...)` for a default message; there is no `normal` alias.

<demo src="../example/demos/MessageStatuses.en-US.tsx"></demo>

### Visual variants

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border). Exceptions from `onClose` or `onClosed` notification callbacks do not retain closed entries or empty manager hosts; resource cleanup is independent of callback execution.

<demo src="../example/demos/MessageVariants.en-US.tsx"></demo>

### Appearance combinations

Enable the loading icon to set its display time in seconds. The example starts at 3 seconds; enter 0 to keep the message open, and seconds are converted to milliseconds for `duration`. Turn on the overlay to block background clicks with either a regular or a loading message; opacity ranges from 0 (transparent) to 1 (opaque) and starts at 0.6.

Use this example for immediate feedback after an action. Adjust variant and status while keeping the content unchanged to compare the available settings.

<demo src="../example/demos/MessageAppearance.en-US.tsx"></demo>

## Content and presentation

### Component Usage

The declarative component supports controlled `open`, three positions, an action area, custom icons, and a close button.

`Message.Component` forwards `id`, `className`, `style`, `aria-*`, and native DOM event listeners to its visible `role="alert"` region in both inline and portal modes. It inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. A function service `id` identifies the message for updates and is separate from a component native DOM `id`.

<demo src="../example/demos/MessageInline.en-US.tsx"></demo>
