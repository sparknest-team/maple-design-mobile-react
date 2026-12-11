import { useRef, useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function SaveGuard() {
  const [value, setValue] = useState<TimeModelValue>("16:00");
  const [status, setStatus] = useState("");
  const attempts = useRef(0);

  const beforeCommit = () => {
    attempts.current += 1;
    const allowed = attempts.current > 1;
    if (!allowed) setStatus("本次保存被拒绝。再次确认即可重试。");
    return Promise.resolve(allowed);
  };

  return <div style={{ display: "grid", gap: 10 }}>
    <p>打开时间编辑器并选择其他分钟。第一次确认会保留草稿，第二次确认才保存。</p>
    <MpTime
      aria-label="取件时间"
      editMode="popup"
      format="HH:mm"
      step={{ minute: 15 }}
      showNowButton={false}
      value={value}
      beforeCommit={beforeCommit}
      onOpenChange={open => {
        if (open) {
          attempts.current = 0;
          setStatus("");
        }
      }}
      onValueChange={next => {
        setValue(next);
        setStatus("时间已保存。");
      }}
    />
    <output aria-label="已保存时间">{String(value ?? "")}</output>
    <p role="status" aria-label="保存状态">{status}</p>
  </div>;
}
