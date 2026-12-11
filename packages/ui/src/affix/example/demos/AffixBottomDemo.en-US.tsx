import { useState } from "react";

function ScrollExample({ title, button, spacer = 0, offsetTop, offsetBottom }: {
  title: string;
  button: string;
  spacer?: number;
  offsetTop?: number;
  offsetBottom?: number;
}) {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return (
    <section style={{ minWidth: 0, maxWidth: "100%" }}>
      <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>{title}</h4>
      <p>Scroll inside the bordered area.</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label={title} style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          {spacer > 0 && <div style={{ height: spacer }} />}
          <MpAffix target={target ?? undefined} offsetTop={offsetTop} offsetBottom={offsetBottom}>
            <MpButton status="primary">{button}</MpButton>
          </MpAffix>
        </div>
      </div>
    </section>
  );
}

export default function AffixBottomDemo() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <ScrollExample title="Top offset" button="Top offset" offsetTop={80} />
      <ScrollExample title="Bottom offset" button="Bottom offset" spacer={240} offsetBottom={20} />
      <ScrollExample title="Scroll container" button="Scroll container" spacer={40} offsetTop={20} />
    </div>
  );
}
