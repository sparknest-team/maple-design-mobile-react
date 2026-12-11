import { useEffect, useRef, useState } from "react";
const scrollStyle = {
  flex: 1,
  minWidth: 0,
  height: 240,
  boxSizing: "content-box" as const,
  overflow: "auto",
  overflowAnchor: "none" as const,
  border: "1px solid #ddd",
  borderRadius: 8,
};
export default function BackTopSwitch() {
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const [alternate, setAlternate] = useState(false);
  useEffect(() => {
    const el = first.current;
    if (el) {
      el.scrollTop = 240;
      el.dispatchEvent(new Event("scroll"));
    }
  }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <p style={{ margin: 0 }}>在面板内滚动，超过 120px 时显示按钮。</p>
      <MpButton onClick={() => setAlternate((v) => !v)}>
        切换滚动目标 {alternate ? "B" : "A"}
      </MpButton>
      <div style={{ position: "relative", display: "flex", gap: 12 }}>
        <div ref={first} style={scrollStyle}>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} style={{ padding: "8px 12px", margin: 0 }}>
              A · 滚动内容 {i + 1}
            </p>
          ))}
        </div>
        <div ref={second} style={scrollStyle}>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} style={{ padding: "8px 12px", margin: 0 }}>
              B · 滚动内容 {i + 1}
            </p>
          ))}
        </div>
        <MpBackTop
          targetContainer={() => (alternate ? second : first).current}
          popupContainer={false}
          visibleHeight={120}
          right={16}
          bottom={16}
          aria-label="回到顶部"
        />
      </div>
    </div>
  );
}
