## API

Import `Form`, `FormItem` (or `Form.Item`), and form types from `@maple-design/ui-react/form`. Import `@maple-design/ui-react/form/style` for styles.

### Form Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `model` | Record holding current field values bound to controlled inputs. | `Record<string, unknown>` | - |
| `rules` | Validation rules keyed by field path; item-level `rules` on `Form.Item` take precedence for that item. | `FormRules` | - |
| `layout` | Form item arrangement layout. | `"horizontal" \| "vertical" \| "inline"` | `"vertical"` |
| `size` | Inherited control size for descendant fields. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `itemDivider` | Renders dividers between form items. | `boolean` | `false` |
| `labelAlign` | Alignment of item labels. | `"start" \| "end"` | `"end"` |
| `contentAlign` | Alignment of item control areas. | `"start" \| "center" \| "end"` | `"start"` |
| `autoLabelWidth` | Automatically matches the widest measured visible label in `"horizontal"` layout. | `boolean` | `false` |
| `labelColProps` | Responsive `Col` props for labels (overridable per `Form.Item`). | `FormColProps` | `{ span: 5, offset: 0 }` |
| `wrapperColProps` | Responsive `Col` props for control wrappers (overridable per `Form.Item`). | `FormColProps` | `{ span: 19, offset: 0 }` |
| `labelColStyle` | Inline styles applied to label columns (overridable per `Form.Item`). | `CSSProperties` | - |
| `wrapperColStyle` | Inline styles applied to wrapper columns (overridable per `Form.Item`). | `CSSProperties` | - |
| `labelColFlex` | Fixed width or flex sizing for label columns (overridable per `Form.Item`). | `number \| string` | - |
| `disabled` | Inherited disabled state for descendant fields (overridable per item or field). | `boolean` | - |
| `readOnly` | Inherited read-only state for descendant fields (overridable per item or field). | `boolean` | - |
| `readPretty` | Inherited read-pretty presentation mode (overridable per item or field). | `boolean` | - |
| `editMode` | Inherited `"direct"` or `"popup"` editing mode for descendant fields. | `"direct" \| "popup"` | - |
| `emptyValues` | Values treated as empty for read-pretty display and built-in `required` checks. | `readonly unknown[]` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode for empty values. | `string` | - |
| `scrollToError` | Scrolls to the first (`"start"`) or last (`"end"`) invalid field in DOM order upon failed submission. | `"start" \| "end"` | - |
| `scrollToErrorOffsetY` | Top offset reserved above the scrolled invalid field (pixels or CSS length). | `number \| string` | `0` |

### Form Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Form.Item` elements and form controls. |

### Form Events

Only the latest active submission delivers callbacks, using the handlers from the latest committed `Form` render. An open uncommitted field draft produces a `field: "editing"` error. Re-submitting inside `onSubmitSuccess` or `onSubmitFailed` causes `onSubmit` to report the newer submission once it settles; asynchronous work returned by callbacks is managed by application code.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Fired with the updated model record after programmatic `resetFields()` or `setFields()` patches. |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | Fired when submission validation settles with values and any errors. |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | Fired when submission validation succeeds with no errors. |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | Fired when submission fails validation or encounters an active editing draft. |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | Fired after a native reset button restores mounted field baselines. |

### Form Methods

Access `FormInstance` via `ref` (which augments the root native `HTMLFormElement`):

| Method | Signature | Description |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates all registered fields; resolves to `undefined` when valid or a keyed error map on failure. |
| `validateField` | `(field: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates one or more field paths; resolves to `undefined` when valid or a keyed error map on failure. |
| `clearValidate` | `(field?: string \| string[]) => void` | Clears validation feedback and invalidates in-flight validation for the given fields (or all fields). |
| `resetFields` | `(field?: string \| string[]) => void` | Restores captured initial baselines and cancels open drafts for the given fields (a reused item tracks baselines per field path). |
| `setFields` | `(data: Record<string, FormFieldData>) => void` | Patches model values, validation status, or server messages via `FormFieldData` records. |
| `scrollToField` | `(field: string) => void` | Scrolls the registered field into view within its scroll container. |

### FormItem Props

`Form.Item` also accepts all layout overrides (`layout`, `labelAlign`, `contentAlign`, `labelColProps`, `wrapperColProps`, `labelColStyle`, `wrapperColStyle`, `labelColFlex`) and inherited field settings (`size`, `disabled`, `readOnly`, `readPretty`, `editMode`, `emptyValues`, `emptyText`).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `field` | Field key, dotted path, or bracket path (e.g. `"rows[0].name"`); rebinding updates registration and cancels any open editor. | `string` | `""` |
| `rules` | Item-specific validation rules (validator functions or schemas with `safeParseAsync`), overriding `Form` rules for this item. | `FormRule \| FormRule[]` | - |
| `htmlFor` | Pairs with a control's native `id` to target it explicitly (clicking an explicit slider label focuses the slider only when the label lies on the native event path). | `string` | - |
| `labelComponent` | Element tag used for the label wrapper (e.g. `"div"` or `"span"` when naming a multi-control group). | `string` | `"label"` |
| `hideLabel` | Hides the visible label column. | `boolean` | `false` |
| `tooltip` | Focusable help tooltip text displayed beside the label. | `string` | - |
| `showColon` | Appends a colon after the label text. | `boolean` | `false` |
| `required` | Enables built-in required validation and displays the required asterisk. | `boolean` | `false` |
| `hideAsterisk` | Hides the visual required asterisk marker. | `boolean` | `false` |
| `asteriskPosition` | Places the required asterisk before (`"start"`) or after (`"end"`) the label. | `"start" \| "end"` | `"start"` |
| `validateTrigger` | Validation trigger event(s): `"change"`, `"input"`, `"focus"`, `"blur"`, `"clear"`, an array of them, or `[]` for manual/submit-only validation. | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `"change"` |
| `validateStatus` | Overrides the displayed validation status. | `"success" \| "warning" \| "danger" \| "validating"` | - |
| `feedback` | Enables status feedback visuals on supporting controls. | `boolean` | `false` |
| `noStyle` | Registers a nested field without rendering visual item chrome. | `boolean` | `false` |
| `rowProps` | Extra `Row` props forwarded to the item row container. | `RowProps` | - |
| `rowClass` | Custom class applied to the item row container. | `PopupClassValue` | - |
| `contentClass` | Custom class applied to the control content container. | `PopupClassValue` | - |
| `contentFlex` | Enables flex layout on the control content wrapper. | `boolean` | `true` |

### FormItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode` | Visible label text or custom React node. |
| `help` | `ReactNode` | Custom help message or node (visible validation errors take precedence over `help`). |
| `extra` | `ReactNode` | Persistent auxiliary content rendered below the control. |
| `children` | `ReactNode` | Form control(s) bound to this item. |

### FormItem Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValidate` | `(valid: boolean) => void` | Fired with the boolean result when explicit item validation finishes. |

### FormItem Methods

Access `FormItemInstance` via `ref` (augmenting the item's root `HTMLDivElement`):

| Method | Signature | Description |
| --- | --- | --- |
| `validate` | `() => Promise<FormValidatedError \| undefined>` | Validates this form item individually. |
| `clearValidate` | `() => void` | Clears validation feedback on this item. |
| `resetValidation` | `() => void` | Resets the internal validation state of this item. |
| `resetField` | `() => void` | Restores this field's baseline value and clears validation feedback. |
| `reset` | `() => void` | Alias of `resetField()`. |

### Form Hooks

| API | Type / Signature | Description |
| --- | --- | --- |
| `useFormItem` | `() => UseFormItemReturn` | Reads inherited field state and forwards supported validation triggers from custom controls. |
| `useFormErrorDescription` | `() => string \| undefined` | Associates visible validation errors or explicit `help` with a custom control's `aria-describedby`. |
| `Form.useForm` | `() => { form: FormProvider \| undefined }` | Reads the nearest enclosing `Form` controller context. |
| `Form.useValidation` | `typeof useValidation` | Creates a standalone validation scope for custom composite fields. |
| `formProps` | `typeof formProps` | Runtime prop definition object for `Form`. |
| `formItemProps` | `typeof formItemProps` | Runtime prop definition object for `Form.Item`. |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | Configures library-wide default props for `Form`. |
| `Form.Item.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | Configures library-wide default props for `Form.Item`. |

## Types

```ts
import {
  mapValidateStatusToSemanticStatus,
  FormItem,
  Form,
  useFormErrorDescription,
  useFormItem,
  type FormBeforeFieldCommit,
  type FormColProps,
  type FormContentAlign,
  type FormEditingError,
  type FormEmits,
  type FormFieldController,
  type FormFieldData,
  type FormFieldEditMode,
  type FormInstance,
  type FormItemAsteriskPosition,
  type FormItemInstance,
  type FormItemProps,
  type FormItemSlots,
  type FormItemValidateStatus,
  type FormLabelAlign,
  type FormLabelFlex,
  type FormLayout,
  type FormLayoutProps,
  type FormProps,
  type FormProvider,
  type FormRule,
  type FormRuleContext,
  type FormRules,
  type FormSlots,
  type FormSubmitError,
  type FormValidatedError,
  type FormValidateErrors,
  type FormValidateTrigger,
  type UseFormItemOptions,
} from '@maple-design/ui-react'
```

```ts
export type FormItemAsteriskPosition = "start" | "end"
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating"
export type FormSubmitError = FormValidatedError | FormEditingError
export type FormLayout = "horizontal" | "vertical" | "inline"
export type FormFieldEditMode = NonNullable<FormProps["editMode"]>
export type FormBeforeFieldCommit = CommitGuard<unknown>
export type FormLabelAlign = "start" | "end"
export type FormContentAlign = "start" | "center" | "end"
export type FormColProps = ColProps
export type FormLabelFlex = string | number
export type FormRules = Record<string, FormRule | FormRule[]>
```

## Usage notes and edge cases

- When a validator throws or its Promise rejects, automatic validation triggered by events (such as `blur`) and form submission reports the exception via the owning window's `reportError` (falling back to `console`), settling busy feedback so validation can be retried. Callers invoking `validate()` or `validateField()` directly handle the returned Promise rejection themselves.
- If a nested model value or field validation rule changes while validation is running (including in-place rule mutations followed by a re-render), the stale result never updates field feedback or fires submission callbacks. Opening any field's deferred editor during submit validation invalidates that submission even if the editor closes before validation finishes.
- Submission and reset are handled by the native `<form>` receiving the event: a separate form portaled inside a dialog handles its own events, and external buttons can target a form via the native `form` ID attribute.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-form-extra-margin-top` | `6px` | `margin-top` |
| `--mp-form-extra-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-extra-text-font-size` | `12px` | `font-size` |
| `--mp-form-help-line-height` | `1.4` | `line-height` |
| `--mp-form-item-asterisk-margin` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-form-item-label-gap` | `12px` | `margin-inline-end`, `padding-inline-end` |
| `--mp-form-item-label-width` | `88px` | `flex`, `width` |
| `--mp-form-label-line-height` | `1.4` | `line-height` |
| `--mp-form-label-min-height` | `24px` | `min-height` |
| `--mp-form-label-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-form-required-symbol-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-form-size-md-item-margin-bottom` | `16px` | `margin-bottom`, `padding-block-start` |
| `--mp-form-size-md-label-font-size` | `14px` | `font-size` |
| `--mp-form-tooltip-margin-left` | `var(--mp-sys-space-2)` | `padding-inline-start` |
| `--mp-form-tooltip-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-vertical-label-margin-bottom` | `8px` | `margin-bottom` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-form-extra-text-color: var(--mp-sys-color-content-secondary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
