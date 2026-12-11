import { useState } from "react";

const stripe = "repeating-linear-gradient(135deg, var(--mp-sys-color-surface-muted) 0 6px, var(--mp-sys-color-border-default) 6px 12px)";
const content = { margin: 0, padding: 16, background: "var(--mp-sys-color-surface-default)" };

export default function DeliverySafeArea() {
  const [bottom, setBottom] = useState(24);
  const [consume, setConsume] = useState(true);
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Bottom inset (CSS px)">
          <MpInputNumber editMode="direct" aria-label="Bottom inset (CSS px)" min={0} max={80} value={bottom}
            onValueChange={value => setBottom(Number(value) || 0)} />
        </MpFormItem>
      </MpForm>
      <MpCheckbox checked={consume} onValueChange={next => setConsume(next === true)}>
        Prevent duplicate nested insets
      </MpCheckbox>
      <MpSafeArea tag="section" edges={["bottom"]} insets={{ bottom }} consume={consume} style={{ background: stripe }}>
        <p style={content}>Page content</p>
        <MpSafeArea tag="footer" edges={["bottom"]}>
          <div style={content}><MpButton status="primary" block>Bottom action</MpButton></div>
        </MpSafeArea>
      </MpSafeArea>
      <output>Outer {bottom}px · Nested {consume ? 0 : bottom}px</output>
    </MpSpace>
  );
}
