### Countdown business clock and deactivation

Countdown RAF refreshes business time, not visual interpolation; CSS duration/reduced motion must not alter the clock. Pause and Activity hiding freeze remaining duration; reveal resumes that value without charging inactive time. Inactive time updates/reset may update data and emit `onChange` but schedule no RAF; `autoStart` is deferred to reveal, and explicit `pause` cancels pending resume. Direct inactive `start` is ignored; disposed `start`/`reset` emit and schedule nothing.

Pause and deactivation synchronize the displayed and render-prop values with the frozen remaining time without emitting another `onChange`. If the deadline has passed before the next frame, pausing displays zero and resuming emits `onEnd` once.

Pausing or resetting cancels pending countdown updates. A newer start or reset takes precedence over an earlier update. `onEnd` fires once per round; `reset` permits a new completion.

### Intro

For real-time display of countdown values, with millisecond precision.

`time` is remaining duration in milliseconds. To align with a deadline, pass `deadline - Date.now()`.

## Basic examples

### Basic Usage

<demo src="../example/demos/CountdownBasic.en-US.tsx"></demo>

## Content and presentation

### Embed in Statistic

When `value` is omitted, Statistic can embed Countdown in `children`.

<demo src="../example/demos/CountdownStatistic.en-US.tsx"></demo>

### Time format and custom content

Compare unit formats, milliseconds and custom time fragments, independently of playback controls.

<details>
<summary>Configuration details and limits</summary>

#### Custom Format

Use `format` to set time text. Higher units not present in the format roll down to the next unit.

#### Custom Style

Use the `children` render function to customize countdown styling.

#### Show Millisecond

Use `S` / `SS` / `SSS` to show milliseconds.

</details>

<demo src="../example/demos/CountdownFormats.en-US.tsx"></demo>

## Interaction and control

### Manual Control

Set `autoStart` to `false`, then control with `start`, `pause`, and `reset`. The `onEnd` callback fires when the countdown finishes.

You can change the format while paused. Call `reset` to start another countdown. Each countdown fires `onEnd` once.

<demo src="../example/demos/CountdownDemo.en-US.tsx"></demo>
