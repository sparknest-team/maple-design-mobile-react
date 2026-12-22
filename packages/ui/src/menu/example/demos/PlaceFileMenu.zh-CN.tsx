import { useState } from "react";
import type { MenuPlacement } from "@maple-design/ui-react/menu";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function PlaceFileMenu() {
  const [placement, setPlacement] = useState<MenuPlacement>("bottom-start");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="菜单方向"
        value={placement}
        options={[
          { label: "下方起始", value: "bottom-start" },
          { label: "上方起始", value: "top-start" },
          { label: "右侧起始", value: "right-start" },
        ]}
        onValueChange={next => {
          if (next === "bottom-start" || next === "top-start" || next === "right-start") setPlacement(next);
        }}
      />
      <MpMenu placement={placement} options={actions}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
    </div>
  );
}
