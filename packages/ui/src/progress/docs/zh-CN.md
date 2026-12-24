# 进度条

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return (
    <section>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="上传进度">
          <MpSlider
            aria-label="上传进度"
            min={0}
            max={100}
            value={percent}
            onValueChange={next => {
              if (typeof next === "number") setPercent(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap>
        <MpCheckbox checked={waiting} onValueChange={next => setWaiting(next === true)}>
          等待上传大小
        </MpCheckbox>
        <MpCheckbox checked={large} onValueChange={next => setLarge(next === true)}>
          放大进度环
        </MpCheckbox>
      </MpSpace>
      <div style={{ fontSize: large ? 24 : 16 }}>
        <MpProgress
          style={{ fontSize: "inherit" }}
          size="4em"
          strokeWidth="0.25em"
          aria-label="上传进度"
          mode="circle"
          percent={percent}
          indeterminate={waiting}
          color={{ "0%": "#267ba5", "100%": "#22aa77" }}
        />
      </div>
    </section>
  );
}
```

[API 参考](api.zh-CN.md)
