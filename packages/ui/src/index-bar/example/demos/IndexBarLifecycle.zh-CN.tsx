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
      <h3>生命周期与保留命令</h3>
      <MpSpace wrap>
        <MpButton onClick={() => command("C")}>跳转 C</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>切换激活</MpButton>
        <MpButton onClick={() => setMounted(value => !value)}>切换挂载</MpButton>
        <MpButton onClick={() => command("A")}>保留命令 A</MpButton>
      </MpSpace>
      <p>变化事件: {changes.join(" / ")}</p>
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
                    <p>分组 {index}</p>
                  </div>
                ))}
              </MpIndexBar>
            </Activity>
          )}
        </div>
      </div>
      <p>停用／卸载后保留命令不滚动、不通知；激活恢复当前定位，不重复变化事件。</p>
    </div>
  );
}
