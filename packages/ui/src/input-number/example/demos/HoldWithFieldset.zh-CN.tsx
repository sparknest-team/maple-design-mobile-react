import { useState } from "react";

export default function HoldWithFieldset() {
  const [quantity, setQuantity] = useState(1);
  const [paused, setPaused] = useState(false);

  return <div style={{ display: "grid", justifyItems: "start", gap: 8 }}>
    <fieldset disabled={paused}>
      <legend>订购数量</legend>
      <MpInputNumber editMode="direct" mode="button" min={1} value={quantity} aria-label="订购数量"
        onValueChange={next => setQuantity(next ?? 1)} onStep={next => {
          if (next === 3) setPaused(true);
        }} />
    </fieldset>
    {paused && <p role="status">核对库存后可继续调整数量。</p>}
    <button type="button" disabled={!paused} onClick={() => setPaused(false)}>继续调整</button>
    <output aria-label="当前数量">{quantity}</output>
  </div>;
}
