Mobile modal surface entering from the top, bottom, left, right, or center. Popup shares its modal controller with Cedar Drawer while retaining mobile safe-area and transition presentation.

## Basic examples

### Basic usage

<demo src="../example/demos/DeliverySheetDemo.en-US.tsx"></demo>

## Positioning and overlay

### Placement

Use `safeAreaInsetLeft` and `safeAreaInsetRight` to add safe-area padding on the sides. Both default to `false`. See [SafeArea](/en-US/components/safe-area/) for host insets and nested containers.

<demo src="../example/demos/Placement.en-US.tsx"></demo>

### Overlay style

<demo src="../example/demos/OverlayStyle.en-US.tsx"></demo>

## Events and motion

### Events

<demo src="../example/demos/Events.en-US.tsx"></demo>

### Motion duration

<demo src="../example/demos/Motion.en-US.tsx"></demo>

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

External `loading` blocks close/switch requests; internal `beforeClose` hook waiting is merged for display.

Set `loading` explicitly to display feedback. Ordinary event return values do not drive loading. `beforeClose` hooks retain their documented pending behavior.

<demo src="../example/demos/Loading.en-US.tsx"></demo>
