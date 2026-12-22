import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function FixedFileMenu() {
  const [fixed, setFixed] = useState(true);
  return (
    <div style={{ maxHeight: 150, overflow: "auto", padding: 12 }}>
      <MpCheckbox checked={fixed} onValueChange={next => setFixed(next === true)}>
        固定定位
      </MpCheckbox>
      <p>上下滚动列表，检查菜单是否跟随文件按钮。</p>
      <MpMenu strategy={fixed ? "fixed" : "absolute"} updateAtScroll options={actions}>
        <MpButton>季度报表</MpButton>
      </MpMenu>
      <p>归档位置为季度报表目录。</p>
    </div>
  );
}
