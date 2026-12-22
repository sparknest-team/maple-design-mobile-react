import { useRef, useState } from "react";
import type { TextareaHandle } from "@maple-design/ui-react/textarea";

export default function HandoverNotes() {
  const editor = useRef<TextareaHandle>(null);
  const [notes, setNotes] = useState<string | null>("Check shelves");
  return (
    <>
      <p>
        Enter inserts a line. Clear restores the handover template. Confirm
        saves it and Escape keeps the previous note.
      </p>
      <MpButton size="sm" onClick={() => editor.current?.select()}>
        Select handover notes
      </MpButton>
      <MpTextarea
        instanceRef={editor}
        aria-label="Handover notes"
        editMode="popup"
        value={notes}
        onChange={setNotes}
        clearable
        defaultValue="Check the handover list"
        maxLength={80}
        showWordLimit
      />
      <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>
        {notes ?? "No handover notes"}
      </output>
    </>
  );
}
