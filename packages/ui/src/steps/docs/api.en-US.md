## API

Import `Steps` (with `Steps.Step`), named export `Step`, and types `StepsProps`, `StepProps`, `StepsInstance`, `StepInstance` from `@maple-design/ui-react/steps`, and load its stylesheet from `@maple-design/ui-react/steps/style`.

### Steps Props

Step indices are 1-based. When `changeable` is enabled, arrow keys move focus among enabled steps, Home and End jump to the first and last enabled steps, and Enter or Space selects the focused step. `Steps`'s `ref` (typed as `StepsInstance`) points to the root `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Controlled active step index (1-based). | `number` | `undefined` |
| `defaultValue` | Initial active step index in uncontrolled mode (1-based). | `number` | `1` |
| `type` | Visual step style; `'arrow'` and `'navigation'` remain horizontal. | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` |
| `orientation` | Layout axis (`'default'` and `'dot'` support `'vertical'`). | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `contentPlacement` | Placement of step text relative to the step indicator (`'vertical'`, `'arrow'`, and `'navigation'` remain `'right'`). | `'right' \| 'bottom'` | `'bottom'` |
| `size` | Step density scale. | `'sm' \| 'md'` | `'md'` |
| `status` | Status of the current step (preceding steps default to `'finish'` and following steps to `'wait'`). | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` |
| `showLine` | Shows connector lines between steps. | `boolean` | `true` |
| `changeable` | Enables interactive step selection by pointer and keyboard. | `boolean` | `false` |

### Steps Slots

Render functions receive `StepScope` (`{ index, status, active, disabled }`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Steps.Step` (or `Step`) items. |
| `finishIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | Custom icon for completed (`'finish'`) steps. |
| `errorIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | Custom icon for `'error'` steps. |

### Steps Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | First callback invoked with the newly selected 1-based step index. |
| `onChange` | `(current: number, previous: number, event: Event) => void` | Invoked after `onValueChange` with the next step, previous step and originating event. |

### Step Props

Declarative `Steps.Step` (or `Step`) configures an individual step. Its `ref` (typed as `StepInstance`) points to `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Overrides the status derived from the parent `Steps`. | `'wait' \| 'process' \| 'finish' \| 'error'` | - |
| `disabled` | Disables selecting or focusing this step when `changeable` is enabled. | `boolean` | `false` |

### Step Slots

Render functions receive `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step heading content. |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Supporting step description. |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Supplementary step body content. |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Replaces the icon inside the step indicator. |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Replaces the entire step indicator node. |

## Types

```ts
import {
  Step,
  Steps,
  type StepInstance,
  type StepProps,
  type StepsContentPlacement,
  type StepsInstance,
  type StepsProps,
  type StepsSize,
  type StepStatus,
  type StepsType,
} from '@maple-design/ui-react'
```

```ts
export type StepsType = "default" | "arrow" | "dot" | "navigation"
export type StepStatus = "wait" | "process" | "finish" | "error"
export type StepsSize = "sm" | "md"
export type StepsContentPlacement = "right" | "bottom"
export type StepsInstance = HTMLDivElement
export type StepInstance = HTMLDivElement
```

## Reading direction and keyboard interaction

`Steps` inherits the nearest `dir="ltr"` or `dir="rtl"` (from DOM ancestors or `LocaleProvider`), including runtime changes. Horizontal steps, connectors, and `type="arrow"` indicators follow reading direction, whereas vertical steps always flow top to bottom; step numbers, progress values, and custom icon content keep their original meaning.

When `changeable` is enabled, `ArrowLeft` / `ArrowRight` moves focus along the active reading direction in horizontal mode, and `ArrowUp` / `ArrowDown` moves focus vertically; `Home` / `End` jumps to the first or last enabled step, skipping `disabled` steps. Pressing `Enter` or `Space` commits the focused step (`onValueChange` / `onChange`); moving focus or switching reading direction alone does not update progress.

## CSS Variables

Override these variables through ThemeProvider or CSS.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-steps-arrow-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-finish` | `var(--mp-sys-color-state-selected)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-background-color-wait` | `var(--mp-sys-color-surface-muted)` | `background-color`, `border-inline-start` |
| `--mp-steps-arrow-item-description-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-description-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-description-margin-top` | `0` | `margin-top` |
| `--mp-steps-arrow-item-gap` | `4px` | `margin-inline-end` |
| `--mp-steps-arrow-item-title-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-arrow-item-title-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-arrow-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-arrow-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-arrow-size-md-title-padding-left` | `16px` | `padding-inline-start` |
| `--mp-steps-arrow-size-sm-title-padding-left` | `20px` | `padding-inline-start` |
| `--mp-steps-changeable-hover-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-steps-circle-horizontal-item-description-margin-top` | `2px` | `margin-top` |
| `--mp-steps-circle-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-circle-item-background-color-finish` | `var(--mp-sys-color-state-selected)` | `background-color` |
| `--mp-steps-circle-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-circle-item-background-color-wait` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-steps-circle-item-border-color-error` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-finish` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-process` | `transparent` | `border` |
| `--mp-steps-circle-item-border-color-wait` | `transparent` | `border` |
| `--mp-steps-circle-item-description-color-error` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-process` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-icon-border-radius` | `50%` | `border-radius` |
| `--mp-steps-circle-item-icon-gap` | `12px` | `inset-inline-start`, `margin-inline-end`, `padding-inline-end` |
| `--mp-steps-circle-item-icon-text-color-error` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-circle-item-icon-text-color-finish` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-steps-circle-item-icon-text-color-process` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-steps-circle-item-icon-text-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-tail-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-circle-item-tail-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-circle-item-tail-color-wait` | `var(--mp-sys-color-border-default)` | `background-color` |
| `--mp-steps-circle-item-tail-size` | `1px` | `height`, `inset-inline-start`, `top`, `width` |
| `--mp-steps-circle-item-title-color-error` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-process` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-circle-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-circle-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-circle-tail-hack-width` | `5000px` | `width` |
| `--mp-steps-circle-vertical-item-description-margin-top` | `2px` | `margin-top` |
| `--mp-steps-circle-vertical-tail-padding-extra` | `6px` | `padding` |
| `--mp-steps-direction-horizontal-description-width` | `140px` | `max-width` |
| `--mp-steps-dot-horizontal-item-description-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-horizontal-item-title-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-item-background-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-dot-item-background-color-finish` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-background-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-background-color-wait` | `var(--mp-sys-color-content-secondary)` | `background-color` |
| `--mp-steps-dot-item-border-color-error` | `var(--mp-sys-color-content-danger)` | `border-color` |
| `--mp-steps-dot-item-border-color-finish` | `var(--mp-sys-color-action-primary)` | `border-color` |
| `--mp-steps-dot-item-border-color-process` | `var(--mp-sys-color-action-primary)` | `border-color` |
| `--mp-steps-dot-item-border-color-wait` | `var(--mp-sys-color-content-secondary)` | `border-color` |
| `--mp-steps-dot-item-description-color-error` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-finish` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-process` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-description-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-icon-border-radius` | `50%` | `border-radius` |
| `--mp-steps-dot-item-icon-gap` | `4px` | `inset-inline-start`, `margin-inline-end`, `padding-top` |
| `--mp-steps-dot-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-dot-item-icon-size)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-dot-item-icon-size` | `8px` | `height`, `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `margin-top`, `padding-top`, `top`, `width` |
| `--mp-steps-dot-item-icon-size-active` | `10px` | `height`, `margin-inline-start`, `margin-top`, `width` |
| `--mp-steps-dot-item-tail-color-error` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-steps-dot-item-tail-color-process` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-dot-item-tail-color-wait` | `var(--mp-sys-color-border-default)` | `background-color` |
| `--mp-steps-dot-item-tail-size` | `1px` | `height`, `top` |
| `--mp-steps-dot-item-title-color-error` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-finish` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-process` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-steps-dot-item-title-color-wait` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-steps-dot-item-title-font-weight-active` | `500` | `font-weight` |
| `--mp-steps-dot-vertical-item-description-margin-top` | `4px` | `margin-top` |
| `--mp-steps-dot-vertical-item-dot-margin-top` | `8px` | `margin-top` |
| `--mp-steps-dot-vertical-item-dot-margin-top-active` | `calc(var(--mp-steps-dot-vertical-item-dot-margin-top) - (var(--mp-steps-dot-item-icon-size-active) - var(--mp-steps-dot-item-icon-size)))` | `margin-top` |
| `--mp-steps-dot-vertical-item-icon-margin-right` | `16px` | `margin-inline-end` |
| `--mp-steps-dot-vertical-tail-padding-bottom` | `2px` | `padding-bottom` |
| `--mp-steps-dot-vertical-tail-padding-top-extra` | `4px` | `padding-top` |
| `--mp-steps-label-vertical-content-width` | `100%` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-navigation-arrow-color` | `var(--mp-sys-color-content-secondary)` | `border` |
| `--mp-steps-navigation-arrow-line-width` | `2px` | `border` |
| `--mp-steps-navigation-arrow-right` | `30px` | `inset-inline-end` |
| `--mp-steps-navigation-arrow-size` | `6px` | `height`, `width` |
| `--mp-steps-navigation-arrow-spacing-right` | `10px` | `padding-inline-end` |
| `--mp-steps-navigation-arrow-top` | `10px` | `top` |
| `--mp-steps-navigation-content-margin-bottom` | `20px` | `margin-bottom` |
| `--mp-steps-navigation-description-padding-right` | `20px` | `padding-inline-end` |
| `--mp-steps-navigation-ink-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-steps-navigation-ink-height` | `2px` | `height` |
| `--mp-steps-navigation-ink-spacing-left` | `0` | `inset-inline-start` |
| `--mp-steps-navigation-ink-spacing-right` | `30px` | `inset-inline-end` |
| `--mp-steps-navigation-margin-right` | `32px` | `margin-inline-end` |
| `--mp-steps-navigation-padding-left` | `20px` | `padding-inline-start` |
| `--mp-steps-node-font-weight` | `500` | `font-weight` |
| `--mp-steps-size-md` | `28px` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `margin-top`, `padding`, `padding-inline-end`, `top`, `width` |
| `--mp-steps-size-md-arrow` | `72px` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--mp-steps-size-md-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-size-md-icon-font-size` | `16px` | `font-size` |
| `--mp-steps-size-md-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-size-md)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-size-md-title-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-steps-size-sm` | `24px` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `padding`, `padding-inline-end`, `top`, `width` |
| `--mp-steps-size-sm-arrow` | `40px` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--mp-steps-size-sm-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-size-sm-icon-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-steps-size-sm-item-icon-margin-left` | `calc((var(--mp-steps-label-vertical-content-width) - var(--mp-steps-size-sm)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--mp-steps-size-sm-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-steps-transition-duration-1` | `0.1s` | `transition` |
| `--mp-steps-transition-timing-function-linear` | `cubic-bezier(0, 0, 1, 1)` | `transition` |
| `--mp-steps-vertical-item-min-height` | `90px` | `min-height` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-steps-arrow-item-description-color-error: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
