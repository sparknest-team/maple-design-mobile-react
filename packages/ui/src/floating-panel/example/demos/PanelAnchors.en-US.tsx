import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

const anchors = [80, 180, 320];
const rows = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index));

export default function PanelAnchors() {
  const [tab, setTab] = useState<TabsName>("basic");
  const [height, setHeight] = useState(80);
  const cells = rows.map(row => <MpCell key={row} title={row} border />);
  const header = (
    <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", minHeight: 40 }}>
      <MpButton htmlType="button" disabled={height === 80} onClick={() => setHeight(anchors[Math.max(0, anchors.indexOf(height) - 1)])}>Collapse</MpButton>
      <span aria-live="polite">{height} px</span>
      <MpButton htmlType="button" disabled={height === 320} onClick={() => setHeight(anchors[Math.min(anchors.length - 1, anchors.indexOf(height) + 1)])}>Expand</MpButton>
    </div>
  );

  return (
    <MpThemeProvider styleVars={{ "--mp-tab-padding": "2px" }} style={{
      position: "relative", boxSizing: "content-box", height: 400, overflow: "hidden", transform: "translateZ(0)",
      border: "1px solid var(--mp-sys-color-border-default)", borderRadius: 8,
    }}>
      <MpTabs style={{ marginTop: 14 }} tabListAriaLabel="Floating panel mode" value={tab} onChange={setTab}>
        <MpTabs.TabsNavs>
          <MpTabs.TabNav name="basic" title="Basic usage" />
          <MpTabs.TabNav name="anchors" title="Custom anchor" />
          <MpTabs.TabNav name="head" title="Drag by header only" />
        </MpTabs.TabsNavs>
        <MpTabs.TabsItems>
          <MpTabs.TabItem name="basic">
            {tab === "basic" && <MpFloatingPanel anchors={[80, 320]} popupContainer={false}>{cells}</MpFloatingPanel>}
          </MpTabs.TabItem>
          <MpTabs.TabItem name="anchors">
            {tab === "anchors" && (
              <MpFloatingPanel value={height} onChange={setHeight} anchors={anchors} popupContainer={false} header={header}>
                <div style={{ textAlign: "center", padding: "5px 15px" }}><p>Panel anchor height: {height} px</p></div>
              </MpFloatingPanel>
            )}
          </MpTabs.TabItem>
          <MpTabs.TabItem name="head">
            {tab === "head" && (
              <MpFloatingPanel anchors={[80, 320]} popupContainer={false} contentDraggable={false}>{cells}</MpFloatingPanel>
            )}
          </MpTabs.TabItem>
        </MpTabs.TabsItems>
      </MpTabs>
    </MpThemeProvider>
  );
}
