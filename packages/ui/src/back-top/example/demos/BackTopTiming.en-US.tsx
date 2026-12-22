import { useRef, useState } from "react";
import type { BackTopInstance } from "@maple-design/ui-react/back-top";

export default function BackTopTiming() {
  const target = useRef<HTMLDivElement>(null);
  const api = useRef<BackTopInstance>(null);
  const retained = useRef<BackTopInstance["scrollToTop"] | null>(null);
  const [duration, setDuration] = useState(1000);

  function useImmediateReturn() {
    retained.current = api.current?.scrollToTop ?? null;
    setDuration(0);
  }

  return (
    <section>
      <MpSpace wrap>
        <MpButton size="sm" onClick={() => { if (target.current) target.current.scrollTop = 280; }}>Scroll the updates</MpButton>
        <MpButton size="sm" onClick={useImmediateReturn}>Switch to immediate return</MpButton>
        <MpButton size="sm" disabled={duration !== 0} onClick={() => retained.current?.()}>Run saved return</MpButton>
      </MpSpace>
      <div style={{ position: "relative", marginBlockStart: 8 }}>
        <div ref={target} role="region" aria-label="Updates" tabIndex={0} style={{ height: 144, overflow: "auto" }}>
          {Array.from({ length: 12 }, (_, index) => (
            <p key={index} style={{ margin: 0, padding: 10 }}>Update {index + 1}</p>
          ))}
        </div>
        <MpBackTop ref={api} targetContainer={() => target.current} popupContainer={false}
          duration={duration} visibleHeight={100} right={8} bottom={8} aria-label="Back to first update" />
      </div>
    </section>
  );
}
