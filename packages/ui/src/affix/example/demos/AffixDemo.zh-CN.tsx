import { useState } from "react";

export default function AffixDemo() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <p>在边框内滚动，观察按钮的固定位置。</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="示例滚动区域" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <MpAffix target={target ?? undefined}>
            <MpButton status="primary">基础用法</MpButton>
          </MpAffix>
        </div>
      </div>
    </>
  );
}
