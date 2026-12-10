import { useId, useState } from "react";
import type { InfiniteScrollStatus } from "@maple-design/ui-react/infinite-scroll";

export default function ReplaceTarget() {
  const first = useId();
  const second = useId();
  const [alternate, setAlternate] = useState(false);
  const [active, setActive] = useState(true);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  const [loads, setLoads] = useState(0);
  const [versions, setVersions] = useState({a: 0, b: 0});
  const selected = alternate ? "b" : "a";
  const target = '[id="' + (alternate ? second : first) + '"]';

  function load() {
    setLoads(value => value + 1);
    setStatus("finished");
  }
  return (
    <section>
      <label>Observed target <select value={alternate ? "b" : "a"} onChange={event => setAlternate(event.target.value === "b")}>
        <option value="a">Delivery list A</option><option value="b">Delivery list B</option>
      </select></label>
      <label><input type="checkbox" checked={active} onChange={event => setActive(event.target.checked)} /> Mount the listener</label>
      <MpButton onClick={() => setStatus("idle")}>Begin another cycle</MpButton>
      <MpButton disabled={!active} onClick={() => {
        setVersions(previous => ({...previous, [selected]: previous[selected] + 1}));
      }}>Replace the current list</MpButton>
      {active && (
        <MpInfiniteScroll target={target} immediate={false} status={status} onStatusChange={setStatus} onLoad={load}
          finished="This check cycle has ended">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            <div key={first + versions.a} id={first} role="region" tabIndex={0} aria-label="Delivery list A" style={{ height: 128, overflow: "auto" }}>
              <div style={{ height: 380 }}>Delivery list A entries</div>
            </div>
            <div key={second + versions.b} id={second} role="region" tabIndex={0} aria-label="Delivery list B" style={{ height: 128, overflow: "auto" }}>
              <div style={{ height: 380 }}>Delivery list B entries</div>
            </div>
          </div>
        </MpInfiniteScroll>
      )}
      <output aria-live="polite">Load requests {loads}</output>
    </section>
  );
}
