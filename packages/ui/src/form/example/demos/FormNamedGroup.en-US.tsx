import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";
export default function FormNamedGroup() {
  const [phone, setPhone] = useState(false);
  const [model, setModel] = useState({ email: "", phone: "" });
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <>
        <label><input type="checkbox" checked={phone} onChange={event => setPhone(event.currentTarget.checked)} /> {"Add telephone field"}</label>
        <MpForm model={model} layout="vertical">
          <MpForm.Item label={"Dispatch contact"}>
            <MpForm.Item noStyle field="email">
              <input type="email" aria-label={phone ? "Email address" : undefined} value={model.email}
                onChange={event => {
                  const email = event.currentTarget.value;
                  setModel(previous => ({ ...previous, email }));
                }} />
            </MpForm.Item>
            {phone && <MpForm.Item noStyle field="phone">
              <MpInput type="tel" aria-label={"Telephone number"} value={model.phone}
                onValueChange={value => setModel(previous => ({ ...previous, phone: value ?? "" }))} />
            </MpForm.Item>}
          </MpForm.Item>
        </MpForm>
      </>
    </MpLocaleProvider>
  );
}
