import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <MpCheckbox checked={hint} onValueChange={next => setHint(next === true)}>
        Float the date hint
      </MpCheckbox>
      <MpDate editMode="direct" hint={hint} placeholder="Pick a date" aria-label="Arrival date" />
    </section>
  );
}
