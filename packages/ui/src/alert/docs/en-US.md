# Alert

Use status for the meaning of the message and variant for its appearance. The example updates the alert when notification settings change and enables dismissal with closable.

```tsx
import { enUS } from "@maple-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpTag checkable value={enabled} onChange={setEnabled} status="info">Notifications</MpTag>
      <MpAlert variant={enabled ? "default" : "text"} title="Preferences" status={enabled ? "success" : "info"} closable>
        {enabled ? "Notifications are on." : "Notifications are off."}
      </MpAlert>
    </MpLocaleProvider>
  );
}
```

With `closable` enabled, clicking the close control or pressing Enter or Space on it calls `onClose`. To restore focus after the alert has been removed, use `onClosed`.

Choose an appearance with `variant`. The initial value is `standard` (tinted background and border). Use `default` for a solid fill, `text` for colored text, `outline` for a border, or `tonal` for a tinted background.

Compare all five variants for a given status, or compare all five statuses using one variant. [Alert appearance](../example/demos/AlertAppearanceDemo.en-US.tsx)
