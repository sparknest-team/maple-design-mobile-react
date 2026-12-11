import { Activity, useState } from "react";
import type { InfiniteScrollStatus } from "@maple-design/ui-react/infinite-scroll";

export default function InfiniteScrollBinding() {
  const [first, setFirst] = useState<HTMLDivElement | null>(null);
  const [second, setSecond] = useState<HTMLDivElement | null>(null);
  const [alternate, setAlternate] = useState(false);
  const [active, setActive] = useState(true);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  const [loads, setLoads] = useState(0);

  function load() {
    setLoads(value => value + 1);
    setStatus("finished");
  }

  return (
    <div>
      <MpButton onClick={() => setAlternate(value => !value)}>Switch target</MpButton>
      <MpButton onClick={() => setActive(value => !value)}>Activate</MpButton>
      <MpButton onClick={() => setStatus("idle")}>New status cycle</MpButton>
      <p>Loads {loads}. Old checks must not replay</p>
      <div ref={setFirst} tabIndex={0} role="region" aria-label="Target A" style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 300 }}>Target A</div>
      </div>
      <div ref={setSecond} tabIndex={0} role="region" aria-label="Target B" style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 300 }}>Target B</div>
      </div>
      <Activity mode={active ? "visible" : "hidden"}>
        <MpInfiniteScroll status={status} onStatusChange={setStatus} immediate={false}
          target={(alternate ? second : first) ?? undefined} onLoad={load}>
          <div>Detector</div>
        </MpInfiniteScroll>
      </Activity>
    </div>
  );
}
