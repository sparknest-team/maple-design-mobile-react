# Statistic

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return (
    <section>
      <MpStatistic
        title="Daily sales"
        value={value}
        prefix="¥"
        precision={2}
        showGroupSeparator
        tabularNums
        animation
        animationDuration={500}
      />
      <MpButton onClick={() => setValue(amount => amount + 100)}>Add a sale</MpButton>
    </section>
  );
}
```

## Growth animation

```tsx
import { useState } from "react";

export default function GrowthAnimation() {
  const [playing, setPlaying] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <fieldset>
      <legend>Growth animation</legend>
      <MpStatistic
        title="Monthly growth"
        value={50.52}
        precision={2}
        suffix="%"
        tabularNums
        animation
        start={playing}
        valueFrom={origin}
        animationDuration={duration}
      />
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Starting value">
          <MpSelect
            aria-label="Starting value"
            value={origin}
            onValueChange={next => setOrigin(Number(next))}
          >
            <MpOption value={0} label="0%" />
            <MpOption value={20} label="20%" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem label="Duration">
          <MpSelect
            aria-label="Duration"
            value={duration}
            onValueChange={next => setDuration(Number(next))}
          >
            <MpOption value={800} label="800 ms" />
            <MpOption value={1600} label="1600 ms" />
          </MpSelect>
        </MpFormItem>
      </MpForm>
      <MpButton onClick={() => setPlaying(value => !value)}>
        {playing ? "Pause growth animation" : "Play growth animation"}
      </MpButton>
    </fieldset>
  );
}
```

[API reference](api.en-US.md)
