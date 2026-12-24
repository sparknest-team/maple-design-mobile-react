Tag is used for marking, categorizing, and filtering. Its API aligns with Cedar Design Web (PC) Tag; corner radius follows theme `--mp-tag-border-radius` by default and supports local `shape` overrides (`pill` or `rounded`).

## Basic examples

### Theme Color

Set the theme color with `status`. Options match Button: `default` `primary` `secondary` `tertiary` `info` `success` `warning` `danger`.

<demo src="../example/demos/TagBasicLabels.en-US.tsx"></demo>

## Appearance and states

### Shape

Use `shape="pill"` for capsule tags or `shape="rounded"` for standard rounded-rectangle tags; omitting `shape` follows `--mp-tag-border-radius` from the active theme.

<demo src="../example/demos/TagRound.en-US.tsx"></demo>

### Custom Color

Override status colors with `color` and `textColor`. With `variant="outline"`, `color` is used as the border color.

Preset outline stays transparent; loading does not trigger preset fill hover. Dark backgrounds consume bg/bg-hover with instance overrides. Preset icon-color is separate from text-color. Unchecked presets remain neutral, while an explicit color still applies. Preset/custom colors do not guarantee contrast on arbitrary backgrounds.

<demo src="../example/demos/TagCustomColors.en-US.tsx"></demo>

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Size

Set size with `size`: `xs` `sm` `md` `lg` `xl`.

#### Outline

Use `variant="outline"` for the outline style.

#### Appearance combinations

Use this example for short labels and category markers. Adjust variant, status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/TagAppearance.en-US.tsx"></demo>

## Content and presentation

### Checkable

Make the tag toggleable with `checkable`, `value` and `onValueChange`.

<demo src="../example/demos/TagControlledCheck.en-US.tsx"></demo>

### Icon

Customize the leading icon with `icon`, and the close icon with `closeIcon`.

<demo src="../example/demos/TagIcons.en-US.tsx"></demo>

## Interaction and control

### Closable

Close buttons support Space / Enter without selecting the tag. Selectable tags also support Space / Enter. Controlled checked is accepted by the parent; otherwise the component stores its state. Loading blocks selection.

Show a close button with `closable`. Use `show` / `onShowChange` or manage a list yourself.

The application updates controlled show / value props. Hiding retains the fade-out effect; className / style apply to the actual tag. CSS variables customize mobile touch sizing.

<demo src="../example/demos/TagDemo.en-US.tsx"></demo>

### Loading

Show a loading state with `loading`.

<demo src="../example/demos/TagBusyControl.en-US.tsx"></demo>
