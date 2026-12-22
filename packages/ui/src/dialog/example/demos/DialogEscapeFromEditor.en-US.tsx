import { useCallback, useState } from "react";
import type { DialogBeforeClose } from "@maple-design/ui-react/dialog";

export default function DialogEscapeFromEditor() {
  const [open, setOpen] = useState(false);
  const [editorOwnsEscape, setEditorOwnsEscape] = useState(true);
  const [requests, setRequests] = useState(0);
  const beforeClose = useCallback<DialogBeforeClose>(() => {
    setRequests(count => count + 1);
    return true;
  }, []);

  return (
    <section>
      <MpButton onClick={() => {
        setEditorOwnsEscape(true);
        setRequests(0);
        setOpen(true);
      }}>Open delivery notes</MpButton>
      <output>Close requests {requests}</output>
      <MpDialog open={open} onOpenChange={setOpen} title="Delivery notes" beforeClose={beforeClose}
        closeButtonAriaLabel="Close delivery notes">
        <label>
          Notes editor
          <MpInput editMode="direct" onKeyDown={event => {
            if (event.key === "Escape" && editorOwnsEscape) event.preventDefault();
          }} />
        </label>
        <p>
          <MpCheckbox checked={editorOwnsEscape} onValueChange={next => setEditorOwnsEscape(next === true)}>
            Handle Escape in the editor
          </MpCheckbox>
        </p>
      </MpDialog>
    </section>
  );
}
