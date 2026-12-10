import { useState } from "react";

export default function AffixDemo() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <p>Scroll inside the bordered area.</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="Scrollable example" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <MpAffix target={target ?? undefined}>
            <MpButton status="primary">Basic usage</MpButton>
          </MpAffix>
        </div>
      </div>
    </>
  );
}
