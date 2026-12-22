import { useState } from "react";
import { createPortal } from "react-dom";

export default function RowFrameGutters() {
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
        <iframe title="Delivery fields" onLoad={event => setMount(event.currentTarget.contentDocument?.body ?? null)}
          srcDoc='<!doctype html><html lang="en-US"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0;padding:16px"></body></html>'
          style={{ display: "block", width: wide ? 820 : 340, maxWidth: "none", height: 110, border: "1px solid #777" }} />
      </div>
      {mount && createPortal(
        <MpRow aria-label="Delivery fields" gutter={[{ xs: 8, md: 24 }, { xs: 4, md: 12 }]}
          style={{ display: "flex" }}>
          <MpCol style={{ flex: 1 }}><div style={{ border: "1px solid #777", padding: 8 }}>Recipient</div></MpCol>
          <MpCol style={{ flex: 1 }}><div style={{ border: "1px solid #777", padding: 8 }}>Delivery address</div></MpCol>
        </MpRow>,
        mount,
      )}
    </section>
  );
}
