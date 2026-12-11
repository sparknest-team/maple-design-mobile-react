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
      <label>菜单方向
        <select value={placement} onChange={event => setPlacement(event.target.value as MenuPlacement)}>
          <option value="bottom-start">下方起始</option>
          <option value="top-start">上方起始</option>
          <option value="right-start">右侧起始</option>
        </select>
      </label>
      <MpMenu placement={placement} options={actions}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
    </div>
  );
}
