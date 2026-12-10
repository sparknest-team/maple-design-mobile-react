import { enUS } from "@maple-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpTag checkable value={enabled} onChange={setEnabled} status="info">
          Notifications
        </MpTag>
        <MpAlert variant={enabled ? "default" : "text"} title="Preferences" status={enabled ? "success" : "info"} closable>
          {enabled ? "Notifications are on." : "Notifications are off."}
        </MpAlert>
      </MpSpace>
    </MpLocaleProvider>
  );
}
