import { useState } from "react";

export default function LoadingEditor() {
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>显示加载反馈</MpCheckbox>
    <MpSwitch aria-label="配送提醒" editMode="popup" loading={loading}
      value={value} onValueChange={next => setValue(next === true)} />
    <output aria-label="已提交状态">{value ? "已启用" : "未启用"}</output>
  </div>;
}
