import { useState } from "react";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  return (
    <section aria-label="配送日期">
      <label>
        面板打开区域{" "}
        <select value={target} onChange={event => setTarget(event.target.value === "field" ? "field" : "icon")}>
          <option value="field">整个字段</option>
          <option value="icon">仅图标</option>
        </select>
      </label>
      <label>
        <input type="checkbox" checked={editable} onChange={event => setEditable(event.target.checked)} />
        允许编辑
      </label>
      <MpDate
        aria-label="配送日期" placeholder="配送日期"
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        defaultValue={"2026-12-04"}
        clearable={false}
      />
      <p>关闭编辑后可选中并复制现有文本。选择仅图标时，可以用图标或在输入框中按向下方向键打开面板。</p>
    </section>
  );
}
