import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function NativeControls() {
  const [value, setValue] = useState(false);
  const [choices, setChoices] = useState<CheckboxValue[] | null>(["read"]);

  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <p style={{ margin: 0 }}>按 Tab 聚焦，按空格或 Enter 切换。禁用项跳过，只读项可聚焦。</p>
    <MpCheckbox name="agreement" checked={value} onValueChange={next => setValue(next === true)}>
      接受协议：{value ? "已接受" : "未接受"}
    </MpCheckbox>
    <MpCheckbox indeterminate aria-label="部分选中" />
    <MpCheckbox defaultChecked readOnly>只读已选</MpCheckbox>
    <MpCheckbox disabled>禁用</MpCheckbox>
    <MpCheckbox status="danger">错误状态</MpCheckbox>
    <MpCheckbox.Group name="permissions" aria-label="权限" max={2} value={choices} onValueChange={setChoices}
      options={[
        { label: "读取", value: "read" },
        { label: "编辑", value: "edit" },
        { label: "管理", value: "admin" },
      ]} />
    <p style={{ margin: 0 }}>最多选择两项：{choices?.join(", ")}</p>
  </div>;
}
