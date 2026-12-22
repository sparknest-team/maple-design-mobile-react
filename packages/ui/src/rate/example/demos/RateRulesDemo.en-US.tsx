import { useState } from "react";

export default function RatingRules() {
  const [score, setScore] = useState<number | null>(6);
  const [preview, setPreview] = useState<number | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return <section>
    <h3>Ten-point rating</h3>
    <MpSpace wrap>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read only</MpCheckbox>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
    </MpSpace>
    <p>Use the arrow keys for half-point steps. Click the current score again to clear it.</p>
    <MpRate aria-label="Ten-point rating" count={10} clearable allowHalf emptyValue={null}
      value={score} onValueChange={setScore} onHoverChange={setPreview} readOnly={readOnly} disabled={disabled} />
    <p>Selected score: {score ?? "Unrated"}</p>
    <p>Hover preview: {preview || "None"}</p>
  </section>;
}
