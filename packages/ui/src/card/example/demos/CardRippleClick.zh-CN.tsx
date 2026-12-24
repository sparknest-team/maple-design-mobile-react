import { useState } from "react";

export default function CardRippleClick() {
  const [clicks, setClicks] = useState(0);
  return (
    <MpCard ripple title="点击此卡片" onClick={() => setClicks((count) => count + 1)}>
      点击次数：<output aria-live="polite">{clicks}</output>
    </MpCard>
  );
}
