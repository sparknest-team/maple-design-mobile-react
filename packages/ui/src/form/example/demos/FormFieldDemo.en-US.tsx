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
    <label><input type="checkbox" checked={locked} onChange={event => setLocked(event.target.checked)} /> Lock form</label>
    <MpForm model={{ code }} onModelChange={next => setCode(String(next.code))} disabled={locked}>
      <MpForm.Item ref={item} field="code" label="Pickup code" htmlFor={id} validateTrigger="blur"
        rules={value => /^\d{4}$/.test(String(value)) || "Enter a four-digit pickup code."}>
        <PickupField id={id} update={setCode} />
      </MpForm.Item>
      <button disabled={locked} type="button" onClick={() => void item.current?.validate()}>Validate pickup code</button>
      <button disabled={locked} type="button" onClick={() => item.current?.resetField()}>Reset pickup code</button>
      <p id={id + "-hint"}>Enter four digits. The field validates on blur.</p>
    </MpForm>
  </section>;
}
