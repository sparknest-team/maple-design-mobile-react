# Statistic

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return <section>
    <MpStatistic title="Daily sales" value={value} prefix="¥" precision={2}
      showGroupSeparator tabularNums animation animationDuration={500}/>
    <button type="button" onClick={() => setValue(amount => amount + 100)}>Add a sale</button>
  </section>;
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
      <MpStatistic title="Monthly growth" value={50.52} precision={2} suffix="%" tabularNums
        animation start={playing} valueFrom={origin} animationDuration={duration} />
      <label>Starting value <select value={origin} onChange={e => setOrigin(Number(e.target.value))}>
        <option value={0}>0%</option>
        <option value={20}>20%</option>
      </select></label>
      <label>Duration <select value={duration} onChange={e => setDuration(Number(e.target.value))}>
        <option value={800}>800 ms</option>
        <option value={1600}>1600 ms</option>
      </select></label>
      <button type="button" onClick={() => setPlaying(value => !value)}>
        {playing ? "Pause growth animation" : "Play growth animation"}
      </button>
    </fieldset>
  );
}
```

[API reference](api.en-US.md)
