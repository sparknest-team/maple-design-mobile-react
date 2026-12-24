Highlight a number or a group of numbers with an optional description.

Use the standalone [Countdown](/en-US/components/countdown/) component for timers. You can also embed [CountTo](/en-US/components/count-to/) as the value.

## Basic examples

### Basic Usage

Use `title` for the description and `value` for the number. `value` accepts a number or a string.

<demo src="../example/demos/StatisticDemo.en-US.tsx"></demo>

## Content and presentation

### Tabular Numbers

Enable `tabularNums` so every digit occupies the same width. This is useful for frequently changing values and vertically aligned numbers. Compare equal-length values such as `1111` and `8888`: proportional numbers may change total width, while tabular numbers remain stable.

<demo src="../example/demos/StatisticTabular.en-US.tsx"></demo>

### Extra

Show extra information below the value with `extra`.

<demo src="../example/demos/StatisticExtra.en-US.tsx"></demo>

### Animation

Placeholder text updates when custom children appear or disappear. Animation pauses on unmount or deactivation.

Turn on `animation` to tween the number. Control playback with `start`.

The demo's Start button changes the parent's `start` from `false` to `true`, playing from `valueFrom` to the target. Repeated clicks do not replay it. Setting `start=false` pauses; switching back to `true` restarts from `valueFrom`, not the paused position.

Duration is finite nonnegative milliseconds. Zero reaches the target on the next frame. Negative, NaN and infinite values produce development prop diagnostics and safely behave as zero without continuing to request frames.

<demo src="../example/demos/animation.en-US.tsx"></demo>

### Countdown

When `value` is omitted, `children` can embed [Countdown](/en-US/components/countdown/).

<demo src="../example/demos/StatisticTimer.en-US.tsx"></demo>

## Customization and slots

### Prefix / Suffix

Add a unit, currency symbol, or trend indicator with `prefix` and `suffix`.

<demo src="../example/demos/StatisticAffixes.en-US.tsx"></demo>

### Custom Value

When `value` is omitted, `children` can render custom content such as `CountTo`.

<demo src="../example/demos/StatisticCounter.en-US.tsx"></demo>
