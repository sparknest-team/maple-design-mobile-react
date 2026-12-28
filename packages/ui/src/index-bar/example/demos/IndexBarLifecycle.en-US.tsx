import { Activity, useRef, useState } from "react";
import type { IndexBarInstance } from "@maple-design/ui-react/index-bar";

export default function IndexBarLifecycle() {
  const [mounted, setMounted] = useState(true);
  const [active, setActive] = useState(true);
  const [changes, setChanges] = useState<Array<string | number>>([]);
  const retained = useRef<IndexBarInstance | null>(null);

  const command = (index: string | number) => retained.current?.scrollTo(index);
  const record = (value: string | number) => {
    setChanges(prev => [...prev, value]);
  };

  return (
    <div>
      <h3>Lifecycle and retained commands</h3>
      <MpSpace wrap>
        <MpButton onClick={() => command("C")}>Scroll to C</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>Toggle active</MpButton>
        <MpButton onClick={() => setMounted(value => !value)}>Toggle mounted</MpButton>
        <MpButton onClick={() => command("A")}>Retained command A</MpButton>
      </MpSpace>
      <p>Changes: {changes.join(" / ")}</p>
      <div style={{ position: "relative", transform: "translateZ(0)" }}>
        <div
          style={{
            height: 180,
            overflow: "auto",
            position: "relative",
            border: "1px solid var(--mp-sys-color-border-default)",
          }}
        >
          {mounted && (
            <Activity mode={active ? "visible" : "hidden"}>
              <MpIndexBar
                ref={instance => {
                  if (instance) retained.current = instance;
                }}
                duration={600}
                onChange={record}
              >
                {["A", "B", "C"].map(index => (
                  <div key={index} style={{ height: 240 }}>
                    <MpIndexBar.Anchor index={index} />
                    <p>Group {index}</p>
                  </div>
                ))}
              </MpIndexBar>
            </Activity>
          )}
        </div>
      </div>
      <p>
        Inactive/disposed retained commands do not scroll or notify. Activation restores active without another change
        event.
      </p>
    </div>
  );
}
