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
          切换全部
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: "inverse",
              skipDisabled: true,
            })
          }
        >
          切换全部（跳过禁用项）
        </MpButton>
        <MpButton
          onClick={() => collapseRef.current?.toggleAll({ expand: true })}
        >
          展开全部
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({ expand: true, skipDisabled: true })
          }
        >
          展开全部（跳过禁用项）
        </MpButton>
        <MpButton
          onClick={() => collapseRef.current?.toggleAll({ expand: false })}
        >
          收起全部
        </MpButton>
        <MpButton
          onClick={() =>
            collapseRef.current?.toggleAll({
              expand: false,
              skipDisabled: true,
            })
          }
        >
          收起全部（跳过禁用项）
        </MpButton>
      </MpSpace>
      <MpCollapse
        ref={collapseRef}
        value={activeNames}
        onChange={setActiveNames}
      >
        <MpCollapse.Item title="面板 1" name="1">
          <div>内容 1</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="面板 2" name="2">
          <div>内容 2</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="面板 3" name="3" disabled>
          <div>内容 3</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="面板 4" name="4" disabled>
          <div>内容 4</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
