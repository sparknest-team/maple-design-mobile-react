import { useState } from "react";

export default function OrderNote() {
  const [note, setNote] = useState("");
  return (
    <section>
      <MpInput
        aria-label="Order note"
        placeholder="Enter an order note"
        value={note}
        error={note.length > 12}
        onValueChange={value => setNote(value ?? "")}
      />
      <MpFormDetails
        errorMessage={note.length > 12 ? "Use at most 12 characters." : ""}
        extraMessage={`${note.length} / 12`}
      />
    </section>
  );
}
