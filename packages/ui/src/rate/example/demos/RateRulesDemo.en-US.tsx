import { useState } from "react";

export default function RatingRules() {
  const [score, setScore] = useState<number | null>(6);
  const [preview, setPreview] = useState<number | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return <section>
    <h3>Ten-point rating</h3>
    <label><input type="checkbox" checked={readOnly} onChange={e => setReadOnly(e.target.checked)} />Read only</label>
    <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} />Disabled</label>
    <p>Use the arrow keys for half-point steps. Click the current score again to clear it.</p>
    <MpRate aria-label="Ten-point rating" count={10} clearable allowHalf emptyValue={null}
      value={score} onValueChange={setScore} onHoverChange={setPreview} readOnly={readOnly} disabled={disabled} />
    <p>Selected score: {score ?? "Unrated"}</p>
    <p>Hover preview: {preview || "None"}</p>
  </section>;
}
