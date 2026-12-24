Single-line or multi-line truncation with optional expansion and Tooltip.

## Basic examples

### Single line

<demo src="../example/demos/EllipsisSingle.en-US.tsx"></demo>

## Content and presentation

### Controlled expansion

<demo src="../example/demos/EllipsisControlled.en-US.tsx"></demo>

### Custom tooltip

<demo src="../example/demos/EllipsisTooltip.en-US.tsx"></demo>

## Data and options

### Multiple lines

`expandTrigger` supports only `click`. Invalid values produce development warnings and do not enable button semantics, click or keyboard expansion. `lineClamp` accepts finite numbers or numeric strings of at least one row and floors decimals. Values below one, nonfinite values and invalid strings warn and fall back to ordinary single-line mode, clearing old multiline styles. Prefer plain text or inline content without independent interactions. The default Tooltip still does not detect actual overflow and remains focusable with Tab when enabled. Custom tooltip content and controlled expansion remain unchanged.

<demo src="../example/demos/EllipsisMulti.en-US.tsx"></demo>

## Interaction and control

### Interactive expansion

<demo src="../example/demos/EllipsisDemo.en-US.tsx"></demo>
