import { useState } from "react";

export default function AffixChange() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [fixed, setFixed] = useState(false);
  return (
    <>
      <p>在边框内滚动，观察按钮的固定位置。</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="示例滚动区域" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <div style={{ height: 40 }} />
          <MpAffix target={target ?? undefined} offsetTop={20} onChange={setFixed}>
            <MpButton status="primary">吸附状态变化</MpButton>
          </MpAffix>
        </div>
      </div>
      <p role="status">固定状态：{fixed ? "已固定" : "未固定"}</p>
    </>
  );
}
