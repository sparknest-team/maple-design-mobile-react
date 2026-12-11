# ProgressGroup

```tsx
import { useState } from "react";

export default function StorageUsage() {
  const [circle, setCircle] = useState(false);
  const [includeBackup, setIncludeBackup] = useState(false);
  const items = [
    { label: "Documents", value: 40, color: "#387ca6" },
    { label: "Photos", value: 35, color: "#3f9671" },
    ...(includeBackup ? [{label: "Backup", value: 45, color: "#ad7545"}] : []),
  ];
  return <section>
    <label><input type="checkbox" checked={circle} onChange={event => setCircle(event.target.checked)}/>Circular view</label>
    <label><input type="checkbox" checked={includeBackup} onChange={event => setIncludeBackup(event.target.checked)}/>Include backup</label>
    <MpProgressGroup aria-label="Storage usage" items={items} mode={circle ? "circle" : "line"} showText
      renderTooltip={({item}) => item.label + " · " + item.percent + "% requested, " + item.displayPercent + "% shown"}/>
  </section>;
}
```

[API reference](api.en-US.md)
