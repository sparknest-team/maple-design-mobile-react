Replacing or clearing the popup reference, or unmounting the component, removes the old window scroll listeners.

After closing or unbinding, pending positioning and scroll-close tasks do not affect a popup opened later.

`mouseEnterDelay` / `mouseLeaveDelay` are interaction delays, separate from CSS enter/leave duration. Cancel, replacement, Activity hiding and unmount invalidate dequeued commits; retained requests cannot schedule while inactive or disposed. Reactivation accepts new requests without replaying old delays. Controlled `open` remains caller-owned.

Clicking another independent reference closes the previous top layer before opening the new one. Nested popups remain inside their parent. Controlled `open` state only receives a close request; the owner may reject it.

### Introduction

A style-agnostic floating-layer primitive for interaction, positioning, portal mounting, stacking and open state. Prefer Tooltip, Popover or Menu for end-user features; use Trigger directly when building another floating component.

## Basic examples

### Basic usage

Set theme variables on the container that receives the popup.

<demo src="../example/demos/TriggerDemo.en-US.tsx"></demo>

## Layout and arrangement

### Placement and arrow

`placement` is the preferred side; `autoFitPosition` defaults to `true` and can change the final side. It is not a position coordinate. `top-start` describes anchor placement and alignment, whereas `top-left` is a container corner. Top/bottom `start` and `end` mirror with reading direction; `left`/`right` remain physical, and vertical `start`/`end` remain top/bottom.

<demo src="../example/demos/TriggerPlacement.en-US.tsx"></demo>

## Interaction and control

### Controlled state and offset

`popupOffset` moves outward on the placement main axis. `popupTranslate` adds a screen-axis x/y translation.

The demo accepts requests through `open` and `onOpenChange` and displays the parent's value. External controls update that value; Enter/Space activates the trigger button, while Escape and outside clicks request closing.

For a popup in a closed shadow root, an outside click is delivered after the browser dispatches the event. Setting `clickOutsideToClose` to `false` before delivery keeps the popup open.

The instance retains `allowClose()` for existing callers. Dismissal follows the current trigger and close settings.

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside content.

<demo src="../example/demos/TriggerControlled.en-US.tsx"></demo>
