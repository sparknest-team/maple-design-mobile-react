import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const model = { contact: { email: "" }, contact_email: "" };

export default function FieldScroll() {
  const form = useRef<FormInstance>(null);
  const [direction, setDirection] = useState<"start" | "end">("start");

  return <div style={{ display: "grid", gap: 12 }}>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      <MpButton size="sm" onClick={() => form.current?.scrollToField("contact.email")}>定位主要邮箱</MpButton>
      <MpButton size="sm" onClick={() => form.current?.scrollToField("contact_email")}>定位备用邮箱</MpButton>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="校验滚动目标"
        value={direction}
        options={[
          { label: "第一个错误", value: "start" },
          { label: "最后一个错误", value: "end" },
        ]}
        onValueChange={next => setDirection(next === "end" ? "end" : "start")}
      />
      <MpButton size="sm" onClick={() => { void form.current?.validate(); }}>校验并定位</MpButton>
    </div>
    <div role="region" aria-label="邮箱字段滚动容器" style={{ maxHeight: 230, overflowY: "auto", paddingInline: 10 }}>
      <MpForm ref={form} model={model} layout="vertical" scrollToError={direction} scrollToErrorOffsetY={12}>
        <MpForm.Item field="contact.email" label="主要邮箱" required><MpInput /></MpForm.Item>
        <div style={{ minHeight: 270 }} />
        <MpForm.Item field="contact_email" label="备用邮箱" required><MpInput /></MpForm.Item>
      </MpForm>
    </div>
  </div>;
}
