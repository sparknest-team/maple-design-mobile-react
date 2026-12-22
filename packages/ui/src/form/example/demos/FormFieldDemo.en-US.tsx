import { useId, useRef, useState } from "react";
import { type FormItemInstance, useFormErrorDescription, useFormItem } from "@maple-design/ui-react/form";

function PickupField({ id, update }: { id: string; update: (value: string) => void }) {
  const { form } = MpForm.useForm();
  const value = String(form?.model?.code ?? "");
  const field = useFormItem();
  const { describe } = useFormErrorDescription();
  return <input id={id} value={value} inputMode="numeric" disabled={field.mergedDisabled}
    readOnly={field.mergedReadonly} aria-invalid={field.mergedStatus === "danger" ? true : undefined}
    aria-describedby={describe(id + "-hint")} onBlur={field.eventHandlers.onBlur}
    onChange={event => {
      update(event.currentTarget.value);
      field.eventHandlers.onChange?.(event);
    }} />;
}

export default function PickupCodeForm() {
  const id = useId();
  const item = useRef<FormItemInstance>(null);
  const [code, setCode] = useState("");
  const [locked, setLocked] = useState(false);
  return <section>
    <MpCheckbox checked={locked} onValueChange={next => setLocked(next === true)}>Lock form</MpCheckbox>
    <MpForm model={{ code }} onModelChange={next => setCode(String(next.code))} disabled={locked}>
      <MpForm.Item ref={item} field="code" label="Pickup code" htmlFor={id} validateTrigger="blur"
        rules={value => /^\d{4}$/.test(String(value)) || "Enter a four-digit pickup code."}>
        <PickupField id={id} update={setCode} />
      </MpForm.Item>
      <MpSpace wrap>
        <MpButton size="sm" disabled={locked} onClick={() => void item.current?.validate()}>Validate pickup code</MpButton>
        <MpButton size="sm" disabled={locked} onClick={() => item.current?.resetField()}>Reset pickup code</MpButton>
      </MpSpace>
      <p id={id + "-hint"}>Enter four digits. The field validates on blur.</p>
    </MpForm>
  </section>;
}
