import { useState, type CSSProperties } from "react";

const stripe = "repeating-linear-gradient(135deg, var(--mp-sys-color-surface-muted) 0 6px, var(--mp-sys-color-border-default) 6px 12px)";
const surfaceStyle: CSSProperties = {
  margin: 0,
  padding: 16,
  background: "var(--mp-sys-color-surface-default)",
};

export default function SafeAreaDemo() {
  const [bottom, setBottom] = useState(24);
  const [consume, setConsume] = useState(true);

  return (
    <section aria-label="底部安全区与嵌套">
      <div style={{ display: "grid", gap: 12 }}>
        <label style={{ display: "grid", gap: 8 }}>
          底部留白（CSS px）
          <MpInputNumber
            editMode="direct"
            aria-label="底部留白"
            min={0}
            max={80}
            value={bottom}
            onValueChange={value => setBottom(Math.max(0, Math.min(80, Number(value) || 0)))}
          />
        </label>
        <MpCheckbox checked={consume} onValueChange={next => setConsume(next === true)}>
          避免嵌套重复留白
        </MpCheckbox>
      </div>
      <p>斜纹是安全区，实色是内容。将底部设为 0，或关闭嵌套保护，比较留白变化。</p>
      <MpSafeArea
        edges={["bottom"]}
        insets={{ bottom }}
        consume={consume}
        style={{
          background: stripe,
          border: "1px solid var(--mp-sys-color-border-default)",
          borderRadius: "var(--mp-sys-radius-md)",
          overflow: "hidden",
        }}
      >
        <div>
          <p style={surfaceStyle}>页面内容</p>
          <MpSafeArea edges={["bottom"]} style={{ background: stripe }}>
            <div style={surfaceStyle}>
              <MpButton status="primary" block>底部操作栏</MpButton>
            </div>
          </MpSafeArea>
        </div>
      </MpSafeArea>
      <p role="status">外层 {bottom}px · 嵌套 {consume ? 0 : bottom}px</p>
    </section>
  );
}
