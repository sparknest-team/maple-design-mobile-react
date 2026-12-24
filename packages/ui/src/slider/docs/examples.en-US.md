Select a value or non-crossing interval within finite bounds.

In a native `dir="auto"` or `<bdi>` scope, changes to the text direction update the thumb position and arrow keys.

A horizontal slider follows the reading direction of its assigned slot in an open shadow root, including after reassignment. A slider mounted inside a closed shadow root follows its ancestors there. When a slider is passed into that root from outside and the internal slot sets the direction, keep the same native `dir` on the element passed into that slot so the thumb position and arrow keys stay in sync.

## Basic examples

### basic-usage

<demo src="../example/demos/SliderDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Layout and arrangement

### Vertical

The parent provides a 300px height. Moving up increases the value; moving down decreases it. Range endpoints cannot cross. There is no separate reverse prop.

<demo src="../example/demos/SliderVerticalDemo.en-US.tsx"></demo>

## Content and presentation

### Tooltips and Custom Handles

<demo src="../example/demos/SharedHandles.en-US.tsx"></demo>

### slider-size

<demo src="../example/demos/TrackHeight.en-US.tsx"></demo>

### custom-style

<demo src="../example/demos/TrackColors.en-US.tsx"></demo>

### Slider thumbs and value labels

Drag the sliders to compare custom thumbs and value labels independently of steps, ranges and keyboard models.

<demo src="../example/demos/ThumbLabels.en-US.tsx"></demo>

## Interaction and control

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for adjusting values within a continuous range. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

Use `beforeCommit` to validate a save. A failed check keeps the editor open.

`emptyValue` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Ticks, Marks and Numeric Input

Numeric input follows the slider step and bounds. Range endpoints cannot cross each other.

<demo src="../example/demos/KeyboardInputs.en-US.tsx"></demo>

### step-size

<demo src="../example/demos/StepSize.en-US.tsx"></demo>

### Controlled and Non-crossing Range

The range accepts model updates. The fixed-value slider records proposals without accepting them; readonly and disabled sliders keep their values.

<demo src="../example/demos/ControlledRange.en-US.tsx"></demo>

### dual-thumb

<demo src="../example/demos/TwoThumbs.en-US.tsx"></demo>

### range

<demo src="../example/demos/Bounds.en-US.tsx"></demo>

### Pointer session cancellation

Every accepted pointer `onStart` has one `onEnd`, including cancellation by disabling/readonly, bounds/step/orientation/range changes, capture loss, owner-window blur, `Activity` deactivation, or unmount. `onEnd` carries the last proposal from that gesture, or its initial value if it never proposed an `onChange`; changing range mode does not convert the old gesture's payload shape. Cancellation ends interaction, does not roll back earlier `onChange` proposals, and does not manufacture another model update. The parent still controls whether to accept proposals. A late pointerup/move cannot `onEnd` the same gesture twice. Notification return Promises are not awaited.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

Steps align to a decimal grid anchored at min, retaining exact endpoints and range constraints; representable decimal and exponential steps are supported. The public model remains Number; increments below its representable spacing cannot be expressed. `formatTooltip` only changes display. Numeric inputs follow their normal blur commit and validation flow; Slider does not add another value publication.

<demo src="../example/demos/InteractionSession.en-US.tsx"></demo>
