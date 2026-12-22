import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const model = { contact: { email: "" }, contact_email: "" };

export default function FieldScroll() {
  const form = useRef<FormInstance>(null);
  const [direction, setDirection] = useState<"start" | "end">("start");

  return <div style={{ display: "grid", gap: 12 }}>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <MpButton size="sm" onClick={() => form.current?.scrollToField("contact.email")}>Go to primary email</MpButton>
      <MpButton size="sm" onClick={() => form.current?.scrollToField("contact_email")}>Go to backup email</MpButton>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Validation scroll target"
        value={direction}
        options={[
          { label: "First error", value: "start" },
          { label: "Last error", value: "end" },
        ]}
        onValueChange={next => setDirection(next === "end" ? "end" : "start")}
      />
      <MpButton size="sm" onClick={() => { void form.current?.validate(); }}>Validate and scroll</MpButton>
    </div>
    <div role="region" aria-label="Email field scroll area" style={{ maxHeight: 230, overflowY: "auto", paddingInline: 10 }}>
      <MpForm ref={form} model={model} layout="vertical" scrollToError={direction} scrollToErrorOffsetY={12}>
        <MpForm.Item field="contact.email" label="Primary email" required><MpInput /></MpForm.Item>
        <div style={{ minHeight: 270 }} />
        <MpForm.Item field="contact_email" label="Backup email" required><MpInput /></MpForm.Item>
      </MpForm>
    </div>
  </div>;
}
