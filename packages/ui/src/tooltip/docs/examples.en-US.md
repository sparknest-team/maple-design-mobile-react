Provides a short description for a control, icon, or truncated text. It responds to hover and keyboard focus by default. Use Popover for interactive content.

## Basic examples

### Basic usage

<demo src="../example/demos/TooltipDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Size

Tooltip implements only `md` and `xs`; the default is `md`.

#### Appearance combinations

Use this example for supplementary descriptions on hover. Adjust status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/TooltipAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Placement, offset and trigger

<demo src="../example/demos/TooltipPlacement.en-US.tsx"></demo>

<demo src="../example/demos/TooltipOffset.en-US.tsx"></demo>

<demo src="../example/demos/TooltipTriggers.en-US.tsx"></demo>

## Content and presentation

### Content, status and color

<demo src="../example/demos/TooltipContent.en-US.tsx"></demo>

With Portal mounting, variables must be in the actual popup scope, for example through `popupStyle`. Trigger-button variables do not automatically inherit into popups.

<demo src="../example/demos/TooltipCustomColors.en-US.tsx"></demo>

### Events and disabled state

<demo src="../example/demos/TooltipEvents.en-US.tsx"></demo>

<demo src="../example/demos/TooltipDisabled.en-US.tsx"></demo>
