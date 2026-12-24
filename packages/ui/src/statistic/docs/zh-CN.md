# 统计数值

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return (
    <section>
      <MpStatistic
        title="今日销售额"
        value={value}
        prefix="¥"
        precision={2}
        showGroupSeparator
        tabularNums
        animation
        animationDuration={500}
      />
      <MpButton onClick={() => setValue(amount => amount + 100)}>增加一笔销售</MpButton>
    </section>
  );
}
```

## 增长率动画

```tsx
import { useState } from "react";

export default function GrowthAnimation() {
  const [playing, setPlaying] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <fieldset>
      <legend>增长率动画</legend>
      <MpStatistic
        title="月增长率"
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
        <MpFormItem label="动画起点">
          <MpSelect
            aria-label="动画起点"
            value={origin}
            onValueChange={next => setOrigin(Number(next))}
          >
            <MpOption value={0} label="0%" />
            <MpOption value={20} label="20%" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem label="动画时长">
          <MpSelect
            aria-label="动画时长"
            value={duration}
            onValueChange={next => setDuration(Number(next))}
          >
            <MpOption value={800} label="800 ms" />
            <MpOption value={1600} label="1600 ms" />
          </MpSelect>
        </MpFormItem>
      </MpForm>
      <MpButton onClick={() => setPlaying(value => !value)}>
        {playing ? "暂停增长率动画" : "播放增长率动画"}
      </MpButton>
    </fieldset>
  );
}
```

[API 参考](api.zh-CN.md)
