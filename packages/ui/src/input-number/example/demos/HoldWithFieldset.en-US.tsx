import { useState } from "react";

export default function HoldWithFieldset() {
  const [quantity, setQuantity] = useState(1);
  const [paused, setPaused] = useState(false);

  return <div style={{ display: "grid", justifyItems: "start", gap: 8 }}>
    <fieldset disabled={paused}>
      <legend>Order quantity</legend>
      <MpInputNumber editMode="direct" mode="button" min={1} value={quantity} aria-label="Order quantity"
        onValueChange={next => setQuantity(next ?? 1)} onStep={next => {
          if (next === 3) setPaused(true);
        }} />
    </fieldset>
    {paused && <p role="status">Check stock before resuming quantity adjustments.</p>}
    <MpButton size="sm" disabled={!paused} onClick={() => setPaused(false)}>Resume adjustments</MpButton>
    <output aria-label="Current quantity">{quantity}</output>
  </div>;
}
