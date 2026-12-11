import { useId, useState } from "react";

export default function FormMixedFieldLabel() {
  const contactLabelId = useId();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <MpFormItem labelComponent="span" label={<span id={contactLabelId}>联系方式</span>}>
      <div
        role="group"
        aria-labelledby={contactLabelId}
        style={{ display: "grid", gap: 8, width: "100%" }}
      >
        <MpInput
          aria-label="邮箱"
          placeholder="邮箱"
          value={email}
          onValueChange={(v) => setEmail(v ?? "")}
        />
        <MpInput
          type="tel"
          aria-label="电话"
          placeholder="电话"
          value={phone}
          onValueChange={(v) => setPhone(v ?? "")}
        />
      </div>
    </MpFormItem>
  );
}
