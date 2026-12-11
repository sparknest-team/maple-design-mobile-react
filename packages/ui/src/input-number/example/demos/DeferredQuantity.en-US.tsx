import { useState } from "react";

const canSave = ({ value }: { value?: number | null }) =>
  Promise.resolve(typeof value === "number" && value >= 3);

export default function DeferredQuantity() {
  const [quantity, setQuantity] = useState<number | null | undefined>(6);
  const [loading, setLoading] = useState(false);

  return <div style={{ display: "grid", gap: 12 }}>
    <p>Enter an integer of 3 or more. If confirmation is rejected, edit the draft and retry.</p>
    <label>
      <input type="checkbox" checked={loading} onChange={event => setLoading(event.currentTarget.checked)} />
      Show loading feedback
    </label>
    <MpInputNumber aria-label="Packing quantity" editMode="popup" size="xl" mode="input"
      min={0} max={20} value={quantity} onValueChange={setQuantity}
      loading={loading} beforeCommit={canSave} />
    <output aria-label="Committed number">{String(quantity)}</output>
  </div>;
}
