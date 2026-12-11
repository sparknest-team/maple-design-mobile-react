# 统计数值

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return <section>
    <MpStatistic title="今日销售额" value={value} prefix="¥" precision={2}
      showGroupSeparator tabularNums animation animationDuration={500}/>
    <button type="button" onClick={() => setValue(amount => amount + 100)}>增加一笔销售</button>
  </section>;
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
      <MpStatistic title="月增长率" value={50.52} precision={2} suffix="%" tabularNums
        animation start={playing} valueFrom={origin} animationDuration={duration} />
      <label>动画起点 <select value={origin} onChange={e => setOrigin(Number(e.target.value))}>
        <option value={0}>0%</option>
        <option value={20}>20%</option>
      </select></label>
      <label>动画时长 <select value={duration} onChange={e => setDuration(Number(e.target.value))}>
        <option value={800}>800 ms</option>
        <option value={1600}>1600 ms</option>
      </select></label>
      <button type="button" onClick={() => setPlaying(value => !value)}>
        {playing ? "暂停增长率动画" : "播放增长率动画"}
      </button>
    </fieldset>
  );
}
```

[API 参考](api.zh-CN.md)
