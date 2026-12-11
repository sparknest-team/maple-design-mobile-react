import { Activity, useLayoutEffect, useRef, useState } from "react";

const stations = [
  { index: "A", name: "机场站" },
  { index: "B", name: "大桥站" },
  { index: "C", name: "中心站" },
];

export default function IndexBarRestore() {
  const scroller = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [clicks, setClicks] = useState(0);
  const [changes, setChanges] = useState(0);

  useLayoutEffect(() => {
    if (!visible) scroller.current?.scrollTo(0, 0);
  }, [visible]);

  return (
    <MpSpace direction="column" size={12}>
      <MpButton size="sm" variant="outline" onClick={() => setVisible(value => !value)}>
        {visible ? "隐藏车站目录" : "显示车站目录"}
      </MpButton>
      <output>点击通知 {clicks} · 变更通知 {changes}</output>
      <div style={{ position: "relative", transform: "translateZ(0)" }}>
        <div
          ref={scroller}
          role="region"
          aria-label="车站目录滚动区域"
          tabIndex={0}
          style={{ height: 200, overflowY: "auto", border: "1px solid var(--mp-color-border-2)", borderRadius: 8 }}
        >
          <Activity mode={visible ? "visible" : "hidden"}>
            <MpIndexBar
              sticky={false}
              onClick={() => setClicks(count => count + 1)}
              onChange={() => setChanges(count => count + 1)}
            >
              {stations.map(station => (
                <section key={station.index} style={{ minHeight: 220 }}>
                  <MpIndexBar.Anchor index={station.index}>{station.name}</MpIndexBar.Anchor>
                </section>
              ))}
            </MpIndexBar>
          </Activity>
        </div>
      </div>
    </MpSpace>
  );
}
