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
      <MpSpace wrap align="center" style={{ marginBottom: 8 }}>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="监听目标"
          value={alternate ? "b" : "a"}
          options={[
            { label: "配送列表 A", value: "a" },
            { label: "配送列表 B", value: "b" },
          ]}
          onValueChange={next => setAlternate(next === "b")}
        />
        <MpCheckbox checked={active} onValueChange={next => setActive(next === true)}>挂载监听器</MpCheckbox>
      </MpSpace>
      <MpButton onClick={() => setStatus("idle")}>开启新一轮检查</MpButton>
      <MpButton disabled={!active} onClick={() => {
        setVersions(previous => ({...previous, [selected]: previous[selected] + 1}));
      }}>替换当前列表</MpButton>
      {active && (
        <MpInfiniteScroll target={target} immediate={false} status={status} onStatusChange={setStatus} onLoad={load}
          finished="本轮检查已完成">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            <div key={first + versions.a} id={first} role="region" tabIndex={0} aria-label="配送列表 A" style={{ height: 128, overflow: "auto" }}>
              <div style={{ height: 380 }}>配送列表 A 内容</div>
            </div>
            <div key={second + versions.b} id={second} role="region" tabIndex={0} aria-label="配送列表 B" style={{ height: 128, overflow: "auto" }}>
              <div style={{ height: 380 }}>配送列表 B 内容</div>
            </div>
          </div>
        </MpInfiniteScroll>
      )}
      <output aria-live="polite">触发次数 {loads}</output>
    </section>
  );
}
