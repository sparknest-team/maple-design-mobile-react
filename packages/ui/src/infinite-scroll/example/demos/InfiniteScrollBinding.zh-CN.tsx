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
      <MpButton onClick={() => setAlternate(value => !value)}>切换目标</MpButton>
      <MpButton onClick={() => setActive(value => !value)}>停用与激活</MpButton>
      <MpButton onClick={() => setStatus("idle")}>新状态周期</MpButton>
      <p>加载次数：{loads}。重新激活后，旧检查不会重复触发。</p>
      <div ref={setFirst} tabIndex={0} role="region" aria-label="目标 A" style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 300 }}>目标 A</div>
      </div>
      <div ref={setSecond} tabIndex={0} role="region" aria-label="目标 B" style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 300 }}>目标 B</div>
      </div>
      <Activity mode={active ? "visible" : "hidden"}>
        <MpInfiniteScroll status={status} onStatusChange={setStatus} immediate={false}
          target={(alternate ? second : first) ?? undefined} onLoad={load}>
          <div>触底检测</div>
        </MpInfiniteScroll>
      </Activity>
    </div>
  );
}
