# Locale

Import the language pack on demand from `@maple-design/ui-react/locale/<lang>` (or `@maple-design/ui-react/locale`). Set the active language with `LocaleProvider`’s `locale` and map that language to its pack through `messages`; unused language packs are excluded from component bundles.

```tsx
import enUS from "@maple-design/ui-react/locale/en-US";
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
