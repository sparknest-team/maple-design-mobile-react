# Form

Collects, validates, and submits field data together with `FormItem`. When `FormItem` provides a `label`, an external label is rendered and the control's floating placeholder is disabled; otherwise controls keep their floating placeholder. Input and selection fields default to the `outline` variant.

[React API reference](./api.en-US.md) · [Examples by section](./examples.en-US.md)

## Inherited form state

```tsx
import { useState } from "react";

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <section>
      <MpButton htmlType="button" onClick={() => setLocked((previous) => !previous)}>
        {locked ? "Enable editing" : "Lock form"}
      </MpButton>
      <MpForm
        layout="horizontal"
        autoLabelWidth
        itemDivider
        labelAlign="start"
        disabled={locked}
        scrollToError="start"
        scrollToErrorOffsetY="12px"
        model={{ delivery, urgent }}
        onModelChange={(next) => {
          setDelivery(next.delivery === true);
          setUrgent(next.urgent === true);
        }}
        onReset={() => setSaved(false)}
        onSubmitSuccess={() => setSaved(true)}
      >
        <MpForm.Item
          field="delivery"
          tooltip="Get updates when your delivery status changes."
          label="Delivery updates"
          help="Unlock the form to change delivery updates."
        >
          <MpSwitch
            value={delivery}
            onValueChange={(value) => {
              setDelivery(value === true);
              setSaved(false);
            }}
          />
        </MpForm.Item>
        <MpForm.Item
          label="Urgent updates"
          field="urgent"
          disabled={false}
          rules={(value: unknown) => value === true || "Enable urgent updates to save."}
        >
          <MpSwitch
            value={urgent}
            onValueChange={(value) => {
              setUrgent(value === true);
              setSaved(false);
            }}
          />
        </MpForm.Item>
        <MpSpace>
          <MpButton status="primary" htmlType="submit">
            Save settings
          </MpButton>
          <MpButton htmlType="reset">Reset settings</MpButton>
        </MpSpace>
        {saved && <p role="status">Settings saved.</p>}
      </MpForm>
      <section aria-label="Delivery contact">
        <MpCheckbox checked={includePhone} editMode="direct" onValueChange={(v) => setIncludePhone(v === true)}>
          Add a phone number
        </MpCheckbox>
        <MpForm.Item label="Delivery contact">
          <MpInput
            type="email"
            aria-label={includePhone ? "Email address" : undefined}
            value={email}
            onValueChange={(v) => setEmail(v ?? "")}
          />
          {includePhone && (
            <MpInput type="tel" aria-label="Phone number" value={phone} onValueChange={(v) => setPhone(v ?? "")} />
          )}
        </MpForm.Item>
      </section>
    </section>
  );
}
```

By default, a field validates on change. For Input, typing triggers `input`, and committing a changed value triggers `change`. For Switch, toggling the value triggers `change`. Set `validateTrigger={["input", "blur"]}` on a Form.Item to check the value during typing and on blur. An empty array leaves validation to submission or an explicit call to `validate` or `validateField`.

Submitting while a field editor is open focuses the editor and calls `onSubmitFailed` with `errors.editing`. Confirm or cancel the draft before submitting again.

When confirming an editor, field rules receive the draft value and a model containing that draft at the field path. A failed rule keeps the editor open. A changed value reaches `beforeCommit` after validation passes and reaches `onChange` after the guard allows it.

Call `resetFields()` on the Form ref to restore all mounted fields, or pass a field path or an array of paths. A reset button inside the form also restores all mounted fields. Apply the resulting model in `onModelChange`, as shown above. Use `setFields` to update selected values or apply server feedback, for example `formRef.current?.setFields({ urgent: { message: "Please confirm this setting." } })`.

Set `scrollToError="start"` or `"end"` to scroll to the first or last invalid field in page order. Use `scrollToErrorOffsetY` to leave room for a fixed header. Call `scrollToField(field)` on the Form ref for manual navigation.

A field rendered through a React portal can scroll inside its own scroll container. When several registered fields have the same name, `scrollToField(name)` uses the first registered field. Automatic error scrolling follows the rendered order. If an error or help message is leaving, the form measures the field position after its exit transition finishes.

In horizontal layout, `autoLabelWidth` aligns all measured labels to the widest visible label. Set `labelColFlex` on a single Form.Item to give it its own width. Use `labelAlign` for the label and `contentAlign` for the control.

Import `formProps` and `formItemProps` from the package root or the `/form` subpath. Set defaults with `Form.setPropsDefaults` or `Form.Item.setPropsDefaults`. Enable `feedback` on an item to show its validation status in Input, InputNumber, and Textarea.

## Custom form fields

Call `useFormItem()` in a custom control to read its disabled state, read-only state, size and validation feedback. Forward control events to `eventHandlers` so the item can apply its configured validation triggers. Set `uninject: true` to opt out of inheritance.

Call `validate()` on the item ref to get its validation result. Use `clearValidate()` or `resetValidation()` to clear feedback, and `resetField()` or `reset()` to restore its initial value. Controlled forms receive the updated model through `onModelChange`.

Use `Form.useForm()` to read the nearest form's model, layout and settings. Outside a form, `form` is undefined. Custom fields can call `form.registerField(controller)` to participate in validation, reset and feedback updates. Call the returned cleanup function on unmount.

When a custom field changes during submission, call `form.invalidateSubmitInputs()` to discard the pending submit result. A separate call to `validate()` or `validateField()` can still deliver its own result and callback.

```tsx
import { useId, useRef, useState } from "react";
import { type FormItemInstance, useFormErrorDescription, useFormItem } from "@maple-design/ui-react/form";

function PickupField({ id, update }: { id: string; update: (value: string) => void }) {
  const { form } = MpForm.useForm();
  const value = String(form?.model?.code ?? "");
  const field = useFormItem();
  const { describe } = useFormErrorDescription();
  return (
    <MpInput
      id={id}
      value={value}
      inputMode="numeric"
      editMode="direct"
      disabled={field.mergedDisabled}
      readOnly={field.mergedReadonly}
      aria-invalid={field.mergedStatus === "danger" ? true : undefined}
      aria-describedby={describe(id + "-hint")}
      onBlur={field.eventHandlers.onBlur}
      onValueChange={(next) => {
        update(next ?? "");
        field.eventHandlers.onChange?.();
      }}
    />
  );
}

export default function PickupCodeForm() {
  const id = useId();
  const item = useRef<FormItemInstance>(null);
  const [code, setCode] = useState("");
  const [locked, setLocked] = useState(false);
  return (
    <section>
      <MpCheckbox checked={locked} editMode="direct" onValueChange={(v) => setLocked(v === true)}>
        Lock form
      </MpCheckbox>
      <MpForm model={{ code }} onModelChange={(next) => setCode(String(next.code))} disabled={locked}>
        <MpForm.Item
          ref={item}
          field="code"
          label="Pickup code"
          htmlFor={id}
          validateTrigger="blur"
          rules={(value) => /^\d{4}$/.test(String(value)) || "Enter a four-digit pickup code."}
        >
          <PickupField id={id} update={setCode} />
        </MpForm.Item>
        <MpSpace>
          <MpButton disabled={locked} htmlType="button" onClick={() => void item.current?.validate()}>
            Validate pickup code
          </MpButton>
          <MpButton disabled={locked} htmlType="button" onClick={() => item.current?.resetField()}>
            Reset pickup code
          </MpButton>
        </MpSpace>
        <p id={id + "-hint"}>Enter four digits. The field validates on blur.</p>
      </MpForm>
    </section>
  );
}
```

## Standalone field validation

Leaving the field runs its rules. When validations overlap, the most recent call updates the message. Reset clears the message and invalidates pending results. Exceptions propagate to the caller.

```tsx
import { useId, useState } from "react";

export default function TrackingNumber() {
  const id = useId();
  const [number, setNumber] = useState("");
  const { errorMessage, validateWithTrigger, resetValidation } = MpForm.useValidation();
  const rule = (value: string) =>
    /^[A-Z]{2}[0-9]{4}$/.test(value) || "Enter two uppercase letters followed by four digits.";
  return (
    <section>
      <MpInput
        id={id}
        aria-label="Tracking number"
        placeholder="Tracking number"
        editMode="direct"
        value={number}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? id + "-error" : undefined}
        onValueChange={(value) => setNumber(value ?? "")}
        onBlur={() => void validateWithTrigger(["blur"], "blur", rule, number)}
      />
      <MpButton htmlType="button" onClick={resetValidation}>
        Clear validation
      </MpButton>
      <p role="status" id={id + "-error"}>
        {errorMessage}
      </p>
    </section>
  );
}
```

## Accessibility and advanced notes

- Use `setFields` to display a server error. The form retains the error if validation throws. A successful retry clears it.
- When `Activity` in React 19.2 or later hides a `noStyle` field, the parent removes its visible validation feedback. Use `setFields` while the field is hidden to change the feedback it shows when visible again.
- When an Input or Slider editor opens in another DOM root, its form error or plain-text help is provided inside the editor. To reference a custom hint element, mount the editor in the same root as that hint.

## TypeScript

Import form types from the package root or the `/form` entry. Use `FormColProps` for label and control columns, `FormLabelFlex` for label width, and `FormItemAsteriskPosition` and `FormItemValidateStatus` for field decorations.

`FormValidateErrors` is the result of `await form.validate()`. A successful validation returns `undefined`. On failure, the result maps field names to validation errors. The `onSubmitFailed` callback uses `FormSubmitError` for each error and also covers an editor that is still open.

Use `FormFieldEditMode` for the form's editing mode and `FormBeforeFieldCommit` for a reusable draft guard. The guard receives the proposed and previous values and an abort signal. The triggering event is optional. `FormEmits` describes submit and reset callbacks. `FormSlots` and `FormItemSlots` describe React content props, including `children` and the item's `label`, `help`, and `extra`.
