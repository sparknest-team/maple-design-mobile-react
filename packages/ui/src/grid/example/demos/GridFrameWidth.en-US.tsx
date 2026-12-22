import { useState } from "react";
import { createPortal } from "react-dom";

const labels = ["Queued", "Dispatched", "In transit", "Delivered"];

export default function GridFrameWidth() {
  const [wide, setWide] = useState(false);
  const [mount, setMount] = useState<HTMLElement | null>(null);
  return (
    <section>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Preview width"
        value={wide ? 820 : 340}
        options={[
          { label: "340px", value: 340 },
          { label: "820px", value: 820 },
        ]}
        onValueChange={next => setWide(next === 820)}
      />
      <div style={{ overflowX: "auto", marginBlockStart: 8 }}>
        <iframe title="Delivery grid" onLoad={event => setMount(event.currentTarget.contentDocument?.body ?? null)}
          srcDoc='<!doctype html><html lang="en-US"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0"></body></html>'
          style={{ display: "block", width: wide ? 820 : 340, maxWidth: "none", height: 144, border: "1px solid #777" }} />
      </div>
      {mount && createPortal(
        <MpGrid aria-label="Delivery grid" cols={{ xs: 2, md: 4 }} rowGap={8} colGap={{ xs: 4, md: 12 }}
          style={{ display: "grid", padding: 8 }}>
          {labels.map(label => (
            <MpGrid.Item key={label} style={{ padding: 8, border: "1px solid #777" }}>{label}</MpGrid.Item>
          ))}
        </MpGrid>,
        mount,
      )}
    </section>
  );
}
