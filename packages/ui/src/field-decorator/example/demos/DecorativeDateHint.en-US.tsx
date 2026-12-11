import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <label>
        <input type="checkbox" checked={hint} onChange={event => setHint(event.target.checked)} />
        Float the date hint
      </label>
      <MpDate editMode="direct" hint={hint} placeholder="Pick a date" aria-label="Arrival date" />
    </section>
  );
}
