Display a number animation transitioning from a start value to a target value.

## Basic examples

### Basic Usage

The `from` and `to` attributes specify the start and target values.

<demo src="../example/demos/CountToBasic.en-US.tsx"></demo>

## Content and presentation

### Precision, duration and easing

Compare final precision and the effect of duration and easing on number transitions. Manual playback remains separate.

<details>
<summary>Configuration details and limits</summary>

#### Precision

Controlling numerical precision with `precision`.

#### Custom Duration

The `duration` prop specifies the animation duration in milliseconds.

#### Custom Animation Curve

The `timingFunction` prop specifies the animation curve.

</details>

<demo src="../example/demos/CountToSettings.en-US.tsx"></demo>

## Customization and slots

### Custom Styles

<demo src="../example/demos/CountToCustom.en-US.tsx"></demo>

## Interaction and control

### Manual Control

You can call the `start`, `pause`, and `reset` methods to manually control the start, pause, and reset of the animation.

Animation pauses when an Activity hides the component and resumes on reveal.

<demo src="../example/demos/CountToDemo.en-US.tsx"></demo>

## Numeric and animation boundaries

### Scientific notation and decimal floor

Precision is an integer from -292 to 292. Fractional and nonfinite precision falls back to 0; out-of-range integers are clamped. Unsupported inputs produce a development prop warning. String precision keeps the existing `parseFloat` conversion. Negative precision rounds at tens/hundreds and larger decimal places. The result is a number rounded toward negative infinity, without trailing-zero padding, and may use scientific notation. Changing precision only reformats the current value. IEEE-754 representability still applies; animation values are not decimal accounting values.

<demo src="../example/demos/CountToFloor.en-US.tsx"></demo>

### Zero duration and replay

Duration is a finite nonnegative number of milliseconds. Zero reaches the target on the next frame. Negative, NaN and infinite values produce development prop diagnostics and safely behave as zero without continuing to request animation frames. Pausing or unmounting before that frame cancels completion. String durations retain `parseFloat` conversion. `reset` reads `autoStart` again. `onEnd` remains a notification; its listener Promise is not awaited.

<demo src="../example/demos/CountToZero.en-US.tsx"></demo>

### Change easing and replay

Changing `timingFunction` affects the next reset, including resets caused by `from`, `to` or `duration` changes. It does not restart the current animation. Pause/start resumes the existing curve; reset creates a fresh playback using the latest function. Clearing the function restores linear easing. A curve may reach the target early, but `onEnd` still reports completion of the configured duration.

<demo src="../example/demos/CountToEasing.en-US.tsx"></demo>
