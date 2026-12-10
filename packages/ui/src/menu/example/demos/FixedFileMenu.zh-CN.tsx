import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function FixedFileMenu() {
  const [fixed, setFixed] = useState(true);
  return (
    <div style={{ maxHeight: 150, overflow: "auto", padding: 12 }}>
      <label>
        <input type="checkbox" checked={fixed} onChange={event => setFixed(event.target.checked)} />
        固定定位
      </label>
      <p>上下滚动列表，检查菜单是否跟随文件按钮。</p>
      <MpMenu strategy={fixed ? "fixed" : "absolute"} updateAtScroll options={actions}>
        <MpButton>季度报表</MpButton>
      </MpMenu>
      <p>归档位置为季度报表目录。</p>
    </div>
  );
}
