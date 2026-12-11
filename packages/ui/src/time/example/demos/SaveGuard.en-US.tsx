import { useRef, useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function SaveGuard() {
  const [value, setValue] = useState<TimeModelValue>("16:00");
  const [status, setStatus] = useState("");
  const attempts = useRef(0);

  const beforeCommit = () => {
    attempts.current += 1;
    const allowed = attempts.current > 1;
    if (!allowed) setStatus("Save rejected. Confirm again to retry.");
    return Promise.resolve(allowed);
  };

  return <div style={{ display: "grid", gap: 10 }}>
    <p>Open the time editor and choose a different minute. The first confirmation keeps the draft open. Confirm again to save it.</p>
    <MpTime
      aria-label="Pickup time"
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
        setStatus("Time saved.");
      }}
    />
    <output aria-label="Saved time">{String(value ?? "")}</output>
    <p role="status" aria-label="Save status">{status}</p>
  </div>;
}
