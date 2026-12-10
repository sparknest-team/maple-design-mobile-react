# 进度条

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return <section>
    <label>上传进度 <input type="range" min="0" max="100" value={percent}
      onChange={event => setPercent(event.target.valueAsNumber)}/></label>
    <label><input type="checkbox" checked={waiting} onChange={event => setWaiting(event.target.checked)}/>等待上传大小</label>
    <label><input type="checkbox" checked={large} onChange={event => setLarge(event.target.checked)}/>放大进度环</label>
    <div style={{fontSize: large ? 24 : 16}}>
      <MpProgress style={{fontSize: "inherit"}} size="4em" strokeWidth="0.25em" aria-label="上传进度" mode="circle" percent={percent} indeterminate={waiting}
        color={{"0%": "#267ba5", "100%": "#22aa77"}}/>
    </div>
  </section>;
}
```

[API 参考](api.zh-CN.md)
