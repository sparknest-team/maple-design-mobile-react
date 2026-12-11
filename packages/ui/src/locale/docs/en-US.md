# Locale

Import the language pack from the locale entry. Set the active language with LocaleProvider’s locale and map that language to its pack through messages. Descendant components use the pack for their built-in text.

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
