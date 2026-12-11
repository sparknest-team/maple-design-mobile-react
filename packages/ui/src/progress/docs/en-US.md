# Progress

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return <section>
    <label>Upload progress <input type="range" min="0" max="100" value={percent}
      onChange={event => setPercent(event.target.valueAsNumber)}/></label>
    <label><input type="checkbox" checked={waiting} onChange={event => setWaiting(event.target.checked)}/>Waiting for upload size</label>
    <label><input type="checkbox" checked={large} onChange={event => setLarge(event.target.checked)}/>Enlarge indicator</label>
    <div style={{fontSize: large ? 24 : 16}}>
      <MpProgress style={{fontSize: "inherit"}} size="4em" strokeWidth="0.25em" aria-label="Upload progress" mode="circle" percent={percent} indeterminate={waiting}
        color={{"0%": "#267ba5", "100%": "#22aa77"}}/>
    </div>
  </section>;
}
```

[API reference](api.en-US.md)
