# Progress

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return (
    <section>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Upload progress">
          <MpSlider
            aria-label="Upload progress"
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
          Waiting for upload size
        </MpCheckbox>
        <MpCheckbox checked={large} onValueChange={next => setLarge(next === true)}>
          Enlarge indicator
        </MpCheckbox>
      </MpSpace>
      <div style={{ fontSize: large ? 24 : 16 }}>
        <MpProgress
          style={{ fontSize: "inherit" }}
          size="4em"
          strokeWidth="0.25em"
          aria-label="Upload progress"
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

[API reference](api.en-US.md)
