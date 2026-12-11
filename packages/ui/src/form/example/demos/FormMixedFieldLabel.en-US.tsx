import { useId, useState } from "react";

export default function FormMixedFieldLabel() {
  const contactLabelId = useId();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <MpFormItem labelComponent="span" label={<span id={contactLabelId}>Contact</span>}>
      <div
        role="group"
        aria-labelledby={contactLabelId}
        style={{ display: "grid", gap: 8, width: "100%" }}
      >
        <MpInput
          aria-label="Email"
          placeholder="Email"
          value={email}
          onValueChange={(v) => setEmail(v ?? "")}
        />
        <MpInput
          type="tel"
          aria-label="Phone"
          placeholder="Phone"
          value={phone}
          onValueChange={(v) => setPhone(v ?? "")}
        />
      </div>
    </MpFormItem>
  );
}
