# LocaleProvider

Missing translations fall back to the outer dictionary and then the global language pack. The dictionary key identifies its language.

```tsx
import { useState } from "react";

export default function DeliverySettings() {
  const [alternate, setAlternate] = useState(false);
  return <section>
    <button type="button" onClick={() => setAlternate(value => !value)}>Change message</button>
    <MpLocaleProvider locale="en-US" messages={{ "en-US": { "common.close": alternate ? "Dismiss notice" : "Close notice" } }}>
      <MpAlert closable>Delivery notifications</MpAlert>
    </MpLocaleProvider>
  </section>;
}
```

Import `localeProviderProps` from the package root or the `/locale-provider` subpath.
