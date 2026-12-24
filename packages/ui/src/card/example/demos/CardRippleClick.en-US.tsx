import { useState } from "react";

export default function CardRippleClick() {
  const [clicks, setClicks] = useState(0);
  return (
    <MpCard ripple title="Click this card" onClick={() => setClicks((count) => count + 1)}>
      Clicks: <output aria-live="polite">{clicks}</output>
    </MpCard>
  );
}
