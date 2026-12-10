# Notification preferences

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

## Alert API

Use `status` (info, success, warning, danger or default) to select the color and status icon. Default status uses the information glyph. Set `showIcon={false}` to hide it, or pass `icon` to replace it. Choose an appearance with `variant`. The initial value is `standard` (tinted background and border). Use `default` for a solid fill, `text` for colored text, `outline` for a border, or `tonal` for a tinted background. `banner` removes the border and corner radius, `center` centers the content, `color` overrides the background, and `elevation` sets the shadow.

Supply a `title` and either `children` or `message`; children take precedence. Use `action` for an additional control. With `closable`, clicking the close control or pressing Enter or Space triggers `onClose`. `onClosed` runs once after removal. Customize the glyph with `closeIcon`. The root and component entry export `alertProps`, `_AlertComponent`, `AlertProps`, `AlertInstance`, `AlertVariant` and `AlertStatus`. Configure defaults with `Alert.setPropsDefaults`.

## Tag

Use `show` and `onShowChange` to control visibility. The first render is immediate. Later visibility changes use an opacity transition. Reopening during a fade keeps the same element. A checkable tag supports Enter and Space. Loading suspends selection and hides the close control.

```tsx
import { useState } from "react";

export default function DeliveryTag() {
  const [visible, setVisible] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setVisible(shown => !shown)}>Toggle tag visibility</button>
      <MpTag show={visible} onShowChange={setVisible} closable checkable defaultValue={false}>
        Priority delivery
      </MpTag>
    </section>
  );
}
```
