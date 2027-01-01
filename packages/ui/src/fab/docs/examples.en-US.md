The floating action button component, press to display a group of action buttons.

Actions in the live preview show a Message and collapse the menu. Changing direction moves the button to a compatible edge. Use click on touch devices; hover is intended for a mouse.

The local preview uses `fixed={false}` and `popupContainer={false}`. The drag example keeps the default `fixed={true}` to enable dragging and uses `popupContainer={false}` to keep the button inside the preview container. Drag boundaries use the container dimensions. Dragging uses touch gestures.

The preview and button remain visible when toggling dragging. Switching it off stops dragging. The preview scrolls with the page.

## Basic examples

### Basic Usage

When importing on demand, also import `@maple-design/ui-react/fab/style`, or use the full stylesheet `@maple-design/ui-react/style`.

<demo src="../example/demos/FabDemo.en-US.tsx"></demo>

## Appearance and states

### Theme Color Button

<demo src="../example/demos/FabStatus.en-US.tsx"></demo>

### Disabled

<demo src="../example/demos/FabDisabled.en-US.tsx"></demo>

## Appearance and positioning

### Trigger Position

<demo src="../example/demos/FabPosition.en-US.tsx"></demo>

## Actions and interaction

### Trigger Method

<demo src="../example/demos/TriggerMode.en-US.tsx"></demo>

### Action Menu Popup Direction

<demo src="../example/demos/FabPlacement.en-US.tsx"></demo>

### Drag

<demo src="../example/demos/FabDrag.en-US.tsx"></demo>

### Trigger Show/Hide

<demo src="../example/demos/FabVisibility.en-US.tsx"></demo>

### Action Menu Expand/Collapse

<demo src="../example/demos/FabControlled.en-US.tsx"></demo>

### Custom Trigger

<demo src="../example/demos/FabCustomTrigger.en-US.tsx"></demo>

### visible versus v-if

Use conditional rendering `{showFab && <MpFab />}` when destroying the instance is acceptable; `visible` is optional. Unmounting destroys FAB, its drag state and action children; remounting reads `defaultOpen` again. `visible={showFab}` retains the instance and internal state while hiding its trigger and actions. FAB uses Drag/Portal, so `visible` controls the actual content internally. The action menu itself still uses `open`.

The default icon button has a localized name; pass `aria-label` or `aria-labelledby` to customize it. When actions exist, the trigger also exposes `aria-expanded` and `aria-controls`. Spread the `triggerProps` supplied to `renderTrigger` onto a custom focusable button; the application owns its disabled state.

Hover mode supports Enter/Space on the trigger. It stays open while focus remains on the trigger or actions after the pointer leaves, and closes when both pointer and focus leave. Escape requests close and returns focus to the trigger when focus was in the actions. Action clicks do not close automatically; control `open` and `onOpenChange` in the application when desired.

`onOpen`, `onClose` and `onOpenChange` are interaction requests which a controlled parent may reject. External prop changes and disabling do not necessarily emit matching request events. `onOpened`/`onClosed` receive the action element after the animation. Position and placement use physical sides without automatic flipping; `FabDrag` is a boolean or an object with `axis`, `attraction`, and `boundary`.
