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
        }}>Collapse and hide container</MpButton>
        <MpButton size="sm" disabled={!hidden} onClick={() => setHidden(false)}>Show container</MpButton>
      </MpSpace>
      <p role="status">{hidden ? "Container hidden" : expanded ? "Draft panel expanded" : "Draft panel collapsed"}</p>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpCollapse value={expanded ? ["draft"] : []} destroyOnHide
          onChange={names => setExpanded(names.includes("draft"))}
          style={{ "--mp-collapse-motion-duration": "360ms" } as CSSProperties}>
          <MpCollapse.Item name="draft" title="Draft">
            <label>Handoff note <MpInput editMode="direct" defaultValue="Initial handoff note" /></label>
          </MpCollapse.Item>
        </MpCollapse>
      </Activity>
    </section>
  );
}
