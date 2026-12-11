# Icon

When React 19.2 or later reveals an icon inside an Activity, the current icon appears immediately. Later name changes use the configured transition. Removing custom children also reveals the current registered icon immediately.

Register icon components with the icons prop on IconProvider. The name in-transit resolves to IconInTransit. Children take precedence over the registered name.

Import `@maple-design/icons-react/style.css` when using `spin` on a standalone SVG icon. Give an icon button its accessible name on the button. When conditional content disappears, Icon shows the current registered glyph. An unregistered name leaves the icon empty.

```tsx
import { useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = {
  IconInTransit: () => <span aria-hidden="true">🚚</span>,
  IconDelivered: () => <span aria-hidden="true">📦</span>,
};

export default function DeliveryStatus() {
  const [delivered, setDelivered] = useState(false);
  return (
    <IconProvider icons={icons}>
      <MpIcon
        role="img"
        aria-label={delivered ? "Delivered" : "In transit"}
        name={delivered ? "delivered" : "in-transit"}
        transition={160}
        size={24}
      />
      <button type="button" onClick={() => setDelivered((value) => !value)}>
        Change delivery status
      </button>
    </IconProvider>
  );
}
```

Install `@maple-design/icons-react` to browse the brand icons. Select an icon to copy a standalone component example. [Searchable icon catalog](../example/demos/IconCatalogDemo.en-US.tsx)
