Separate content sections in lists and layouts.

## Basic examples

### Basic Usage

Separate adjacent content sections.

<demo src="../example/demos/DividerBasic.en-US.tsx"></demo>

## Layout and arrangement

### Vertical Divider

Vertical text aligns from top to bottom. The separator exposes its orientation through `aria-orientation`.

Set `orientation="vertical"` in a flex container with available height. Text follows the vertical direction.

<demo src="../example/demos/DividerVertical.en-US.tsx"></demo>

## Content and presentation

### With Text

Use `description` and `textAlign` to position text at the start, center or end. Toggle RTL to inspect logical start/end alignment.

<demo src="../example/demos/DividerText.en-US.tsx"></demo>

### Line size, style and color

Give a horizontal line 12px above and 24px below with `spacing={[12, 24]}`. Use `inset={[8, 32]}` to shorten the start and end by different amounts. On a vertical line, the inset runs from top to bottom.

<demo src="../example/demos/DividerLine.en-US.tsx"></demo>

## Customization and slots

### Custom Content

Children take priority over `description`. Provide padding for custom content in the caller.

<demo src="../example/demos/DividerCustom.en-US.tsx"></demo>

## Interaction and control

### Live Properties

Toggle orientation, custom text, opacity and hairline to inspect updates and restoration.

<demo src="../example/demos/DividerAppearance.en-US.tsx"></demo>

## Content and layout

### Content height and minimum thickness

Multiline descriptions and custom content occupy their full height, including `spacing={0}`. Subsequent content stays below the divider.

<demo src="../example/demos/DividerContentFlow.en-US.tsx"></demo>
