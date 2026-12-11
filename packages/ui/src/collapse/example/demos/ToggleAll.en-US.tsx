import { useState, useRef } from "react";
import type {
  CollapseActiveNames,
  CollapseInstance,
} from "@maple-design/ui-react/collapse";

export default function ToggleAll() {
  const [activeNames, setActiveNames] = useState<CollapseActiveNames>([
    "2",
    "4",
  ]);
  const collapseRef = useRef<CollapseInstance>(null);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace wrap>
        <MpButton
          onClick={() => collapseRef.current?.toggleAll({ expand: "inverse" })}
        >
          Toggle all
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: "inverse",
              skipDisabled: true,
            })
          }
        >
          Toggle all (skip disabled)
        </MpButton>
        <MpButton
          onClick={() => collapseRef.current?.toggleAll({ expand: true })}
        >
          Expand all
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({ expand: true, skipDisabled: true })
          }
        >
          Expand all (skip disabled)
        </MpButton>
        <MpButton
          onClick={() => collapseRef.current?.toggleAll({ expand: false })}
        >
          Collapse all
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: false,
              skipDisabled: true,
            })
          }
        >
          Collapse all (skip disabled)
        </MpButton>
      </MpSpace>
      <MpCollapse
        ref={collapseRef}
        value={activeNames}
        onChange={setActiveNames}
      >
        <MpCollapse.Item title="Panel 1" name="1">
          <div>Content 1</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Panel 2" name="2">
          <div>Content 2</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Panel 3" name="3" disabled>
          <div>Content 3</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Panel 4" name="4" disabled>
          <div>Content 4</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
