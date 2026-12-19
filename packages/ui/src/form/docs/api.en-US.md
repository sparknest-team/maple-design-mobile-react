## API

Import `Form`, `FormItem` (or `Form.Item`), and form types from `@maple-design/ui-react/form`. Import `@maple-design/ui-react/form/style` for styles.

### Form Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `model` | `Record<string, unknown>` | - | Record holding current field values bound to controlled inputs. |
| `rules` | `FormRules` | - | Validation rules keyed by field path; item-level `rules` on `Form.Item` take precedence for that item. |
| `layout` | `"horizontal" \| "vertical" \| "inline"` | `"vertical"` | Form item arrangement layout. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - | Inherited control size for descendant fields. |
| `itemDivider` | `boolean` | `false` | Renders dividers between form items. |
| `labelAlign` | `"start" \| "end"` | `"end"` | Alignment of item labels. |
| `contentAlign` | `"start" \| "center" \| "end"` | `"start"` | Alignment of item control areas. |
| `autoLabelWidth` | `boolean` | `false` | Automatically matches the widest measured visible label in `"horizontal"` layout. |
| `labelColProps` | `FormColProps` | `{ span: 5, offset: 0 }` | Responsive `Col` props for labels (overridable per `Form.Item`). |
| `wrapperColProps` | `FormColProps` | `{ span: 19, offset: 0 }` | Responsive `Col` props for control wrappers (overridable per `Form.Item`). |
| `labelColStyle` | `CSSProperties` | - | Inline styles applied to label columns (overridable per `Form.Item`). |
| `wrapperColStyle` | `CSSProperties` | - | Inline styles applied to wrapper columns (overridable per `Form.Item`). |
| `labelColFlex` | `number \| string` | - | Fixed width or flex sizing for label columns (overridable per `Form.Item`). |
| `disabled` | `boolean` | - | Inherited disabled state for descendant fields (overridable per item or field). |
| `readOnly` | `boolean` | - | Inherited read-only state for descendant fields (overridable per item or field). |
| `readPretty` | `boolean` | - | Inherited read-pretty presentation mode (overridable per item or field). |
| `editMode` | `"direct" \| "popup"` | - | Inherited `"direct"` or `"popup"` editing mode for descendant fields. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty for read-pretty display and built-in `required` checks. |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode for empty values. |
| `scrollToError` | `"start" \| "end"` | - | Scrolls to the first (`"start"`) or last (`"end"`) invalid field in DOM order upon failed submission. |
| `scrollToErrorOffsetY` | `number \| string` | `0` | Top offset reserved above the scrolled invalid field (pixels or CSS length). |

### Form Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Form.Item` elements and form controls. |

### Form Event Callbacks

Only the latest active submission delivers callbacks, using the handlers from the latest committed `Form` render. An open uncommitted field draft produces a `field: "editing"` error. Re-submitting inside `onSubmitSuccess` or `onSubmitFailed` causes `onSubmit` to report the newer submission once it settles; asynchronous work returned by callbacks is managed by application code.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Fired with the updated model record after programmatic `resetFields()` or `setFields()` patches. |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | Fired when submission validation settles with values and any errors. |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | Fired when submission validation succeeds with no errors. |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | Fired when submission fails validation or encounters an active editing draft. |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | Fired after a native reset button restores mounted field baselines. |

### Form Instance Methods

Access `FormInstance` via `ref` (which augments the root native `HTMLFormElement`):

| Method | Signature | Description |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates all registered fields; resolves to `undefined` when valid or a keyed error map on failure. |
| `validateField` | `(field: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates one or more field paths; resolves to `undefined` when valid or a keyed error map on failure. |
| `clearValidate` | `(field?: string \| string[]) => void` | Clears validation feedback and invalidates in-flight validation for the given fields (or all fields). |
| `resetFields` | `(field?: string \| string[]) => void` | Restores captured initial baselines and cancels open drafts for the given fields (a reused item tracks baselines per field path). |
| `setFields` | `(data: Record<string, FormFieldData>) => void` | Patches model values, validation status, or server messages via `FormFieldData` records. |
| `scrollToField` | `(field: string) => void` | Scrolls the registered field into view within its scroll container. |

### Form.Item Props

`Form.Item` also accepts all layout overrides (`layout`, `labelAlign`, `contentAlign`, `labelColProps`, `wrapperColProps`, `labelColStyle`, `wrapperColStyle`, `labelColFlex`) and inherited field settings (`size`, `disabled`, `readOnly`, `readPretty`, `editMode`, `emptyValues`, `emptyText`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `field` | `string` | `""` | Field key, dotted path, or bracket path (e.g. `"rows[0].name"`); rebinding updates registration and cancels any open editor. |
| `rules` | `FormRule \| FormRule[]` | - | Item-specific validation rules (validator functions or schemas with `safeParseAsync`), overriding `Form` rules for this item. |
| `htmlFor` | `string` | - | Pairs with a control's native `id` to target it explicitly (clicking an explicit slider label focuses the slider only when the label lies on the native event path). |
| `labelComponent` | `string` | `"label"` | Element tag used for the label wrapper (e.g. `"div"` or `"span"` when naming a multi-control group). |
| `hideLabel` | `boolean` | `false` | Hides the visible label column. |
| `tooltip` | `string` | - | Focusable help tooltip text displayed beside the label. |
| `showColon` | `boolean` | `false` | Appends a colon after the label text. |
| `required` | `boolean` | `false` | Enables built-in required validation and displays the required asterisk. |
| `hideAsterisk` | `boolean` | `false` | Hides the visual required asterisk marker. |
| `asteriskPosition` | `"start" \| "end"` | `"start"` | Places the required asterisk before (`"start"`) or after (`"end"`) the label. |
| `validateTrigger` | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `"change"` | Validation trigger event(s): `"change"`, `"input"`, `"focus"`, `"blur"`, `"clear"`, an array of them, or `[]` for manual/submit-only validation. |
| `validateStatus` | `"success" \| "warning" \| "danger" \| "validating"` | - | Overrides the displayed validation status. |
| `feedback` | `boolean` | `false` | Enables status feedback visuals on supporting controls. |
| `noStyle` | `boolean` | `false` | Registers a nested field without rendering visual item chrome. |
| `rowProps` | `RowProps` | - | Extra `Row` props forwarded to the item row container. |
| `rowClass` | `PopupClassValue` | - | Custom class applied to the item row container. |
| `contentClass` | `PopupClassValue` | - | Custom class applied to the control content container. |
| `contentFlex` | `boolean` | `true` | Enables flex layout on the control content wrapper. |

### Form.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode` | Visible label text or custom React node. |
| `help` | `ReactNode` | Custom help message or node (visible validation errors take precedence over `help`). |
| `extra` | `ReactNode` | Persistent auxiliary content rendered below the control. |
| `children` | `ReactNode` | Form control(s) bound to this item. |

### Form.Item Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValidate` | `(valid: boolean) => void` | Fired with the boolean result when explicit item validation finishes. |

### Form.Item Instance Methods

Access `FormItemInstance` via `ref` (augmenting the item's root `HTMLDivElement`):

| Method | Signature | Description |
| --- | --- | --- |
| `validate` | `() => Promise<FormValidatedError \| undefined>` | Validates this form item individually. |
| `clearValidate` | `() => void` | Clears validation feedback on this item. |
| `resetValidation` | `() => void` | Resets the internal validation state of this item. |
| `resetField` | `() => void` | Restores this field's baseline value and clears validation feedback. |
| `reset` | `() => void` | Alias of `resetField()`. |

### Custom Field Integration and Utilities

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

### Usage notes and edge cases

- When a validator throws or its Promise rejects, automatic validation triggered by events (such as `blur`) and form submission reports the exception via the owning window's `reportError` (falling back to `console`), settling busy feedback so validation can be retried. Callers invoking `validate()` or `validateField()` directly handle the returned Promise rejection themselves.
- If a nested model value or field validation rule changes while validation is running (including in-place rule mutations followed by a re-render), the stale result never updates field feedback or fires submission callbacks. Opening any field's deferred editor during submit validation invalidates that submission even if the editor closes before validation finishes.
- Submission and reset are handled by the native `<form>` receiving the event: a separate form portaled inside a dialog handles its own events, and external buttons can target a form via the native `form` ID attribute.
