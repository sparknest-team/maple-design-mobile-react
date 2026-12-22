import { Activity, useEffect, useState, type CSSProperties } from "react";

export default function CollapseActivity() {
  const [expanded, setExpanded] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    if (!hiding) return;
    const frame = requestAnimationFrame(() => {
      setHidden(true);
      setHiding(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [hiding]);

  return (
    <section>
      <MpSpace wrap>
        <MpButton size="sm" disabled={!expanded || hidden || hiding} onClick={() => {
          setExpanded(false);
          setHiding(true);
        }}>收起时隐藏容器</MpButton>
        <MpButton size="sm" disabled={!hidden} onClick={() => setHidden(false)}>恢复容器</MpButton>
      </MpSpace>
      <p role="status">{hidden ? "容器已隐藏" : expanded ? "草稿面板已展开" : "草稿面板已收起"}</p>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpCollapse value={expanded ? ["draft"] : []} destroyOnHide
          onChange={names => setExpanded(names.includes("draft"))}
          style={{ "--mp-collapse-motion-duration": "360ms" } as CSSProperties}>
          <MpCollapse.Item name="draft" title="草稿">
            <label>交接备注 <MpInput editMode="direct" defaultValue="第一版交接备注" /></label>
          </MpCollapse.Item>
        </MpCollapse>
      </Activity>
    </section>
  );
}
