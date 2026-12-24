The same scenarios, parameters and interactions as Cedar. Only component prefixes differ; themes and site shells remain independent.

## Basic examples

### Basic usage

Badges use a red background and white text by default.

<demo src="../example/demos/BadgeBasic.en-US.tsx"></demo>

## Appearance and states

### Statuses and colors

The bg-color fallback and danger fill use red backgrounds with white text: danger level 7 in light mode and level 4 in dark mode. Fixed neutral light gray and secondary/tertiary gray levels are intentional component colors. Override the border-color isolation ring to match the host surface. Callers must ensure contrast for custom color/textColor values.

<demo src="../example/demos/BadgeColors.en-US.tsx"></demo>

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for notification counts and markers. Adjust variant, status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/BadgeAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Positions and offsets

<demo src="../example/demos/BadgePositions.en-US.tsx"></demo>

## Content and presentation

### Inline and standalone

<demo src="../example/demos/BadgeInline.en-US.tsx"></demo>

### Dot badges

<demo src="../example/demos/BadgeDot.en-US.tsx"></demo>

### Maximum and zero

<demo src="../example/demos/BadgeDemo.en-US.tsx"></demo>

### Show and hide

<demo src="../example/demos/BadgeVisibility.en-US.tsx"></demo>

## Customization and slots

### Custom content

<demo src="../example/demos/BadgeCustom.en-US.tsx"></demo>
