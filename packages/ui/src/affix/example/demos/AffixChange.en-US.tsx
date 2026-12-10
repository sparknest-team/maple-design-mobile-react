import { useState } from "react";

export default function AffixChange() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [fixed, setFixed] = useState(false);
  return (
    <>
      <p>Scroll inside the bordered area.</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="Scrollable example" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <div style={{ height: 40 }} />
          <MpAffix target={target ?? undefined} offsetTop={20} onChange={setFixed}>
            <MpButton status="primary">Change event</MpButton>
          </MpAffix>
        </div>
      </div>
      <p role="status">Fixed: {String(fixed)}</p>
    </>
  );
}
