import { useState } from "react";
const options = ["Design", "Engineering", "Operations"];

export default function CustomDraft() {
  const [value, setValue] = useState<string | null>("");
  return (
    <div>
      <p>选择候选项会立即提交；输入自定义内容后点击确认。</p>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        editMode="popup"
        options={options}
        aria-label="输入建议"
      />
      <p>已提交: {value || "—"}</p>
    </div>
  );
}
