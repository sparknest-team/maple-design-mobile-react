import { useRef, useState } from "react";
import type { IndexBarInstance } from "@maple-design/ui-react/index-bar";

export default function ManageDirectory() {
  const active = useRef<IndexBarInstance | null>(null);
  const retained = useRef<IndexBarInstance | null>(null);
  const [mounted, setMounted] = useState(true);
  const [rename, setRename] = useState(false);
  const [status, setStatus] = useState("No change event yet");

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap align="center" size={12}>
        <MpCheckbox checked={mounted} onValueChange={checked => setMounted(Boolean(checked))}>
          Show directory
        </MpCheckbox>
        <MpCheckbox checked={rename} onValueChange={checked => setRename(Boolean(checked))}>
          Rename B to C
        </MpCheckbox>
        <MpButton size="sm" variant="outline" onClick={() => { retained.current = active.current; }}>
          Keep handle
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => retained.current?.scrollTo(rename ? "C" : "B")}>
          Jump with retained handle
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => active.current?.scrollTo(0, { event: false })}>
          Silently jump to number zero
        </MpButton>
      </MpSpace>
      <output>{status}</output>
      <div style={{ position: "relative", transform: "translateZ(0)" }}>
        <div style={{ height: 180, overflowY: "auto", border: "1px solid var(--mp-color-border-2)", borderRadius: 8 }}>
          {mounted && (
            <MpIndexBar
              ref={active}
              sticky={false}
              stickyOffsetTop={8}
              duration={250}
              onChange={index => setStatus("Selected " + String(index))}
            >
              <MpIndexBar.Anchor index={0} />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>Number group</p>
              <MpIndexBar.Anchor index="0" />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>Text group</p>
              <MpIndexBar.Anchor index={rename ? "C" : "B"} />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>Final group</p>
            </MpIndexBar>
          )}
        </div>
      </div>
    </MpSpace>
  );
}
