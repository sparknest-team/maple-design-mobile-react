import { useEffect, useRef } from "react";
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
export default function BackTopPosition() {
  const first = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = first.current;
    if (el) {
      el.scrollTop = 240;
      el.dispatchEvent(new Event("scroll"));
    }
  }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <p style={{ margin: 0 }}>Scroll inside this panel. The button appears at 120px.</p>
      <div style={{ position: "relative", display: "flex", gap: 12 }}>
        <div ref={first} style={scrollStyle}>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} style={{ padding: "8px 12px", margin: 0 }}>
              A · Scroll content {i + 1}
            </p>
          ))}
        </div>
        <MpBackTop
          targetContainer={() => first.current}
          popupContainer={false}
          visibleHeight={120}
          right={64}
          bottom={32}
          aria-label="Back to top"
        />
      </div>
    </div>
  );
}
