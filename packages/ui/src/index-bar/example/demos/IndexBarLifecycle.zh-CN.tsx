import { useRef, useState } from "react";
import type { IndexBarInstance } from "@maple-design/ui-react/index-bar";

export default function ManageDirectory() {
  const active = useRef<IndexBarInstance | null>(null);
  const retained = useRef<IndexBarInstance | null>(null);
  const [mounted, setMounted] = useState(true);
  const [rename, setRename] = useState(false);
  const [status, setStatus] = useState("尚未收到变更事件");

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap align="center" size={12}>
        <MpCheckbox checked={mounted} onValueChange={checked => setMounted(Boolean(checked))}>
          显示目录
        </MpCheckbox>
        <MpCheckbox checked={rename} onValueChange={checked => setRename(Boolean(checked))}>
          将 B 改为 C
        </MpCheckbox>
        <MpButton size="sm" variant="outline" onClick={() => { retained.current = active.current; }}>
          保留句柄
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => retained.current?.scrollTo(rename ? "C" : "B")}>
          用保留句柄定位
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => active.current?.scrollTo(0, { event: false })}>
          静默定位到数字 0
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
              onChange={index => setStatus("选中 " + String(index))}
            >
              <MpIndexBar.Anchor index={0} />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>数字分组</p>
              <MpIndexBar.Anchor index="0" />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>文本分组</p>
              <MpIndexBar.Anchor index={rename ? "C" : "B"} />
              <p style={{ minHeight: 170, margin: 0, padding: "8px 12px" }}>末尾分组</p>
            </MpIndexBar>
          )}
        </div>
      </div>
    </MpSpace>
  );
}
