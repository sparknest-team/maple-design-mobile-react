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
      <button type="button" onClick={() => {
        setEditorOwnsEscape(true);
        setRequests(0);
        setOpen(true);
      }}>打开配送备注</button>
      <output>关闭请求 {requests}</output>
      <MpDialog open={open} onOpenChange={setOpen} title="配送备注" beforeClose={beforeClose}
        closeButtonAriaLabel="关闭配送备注">
        <label>
          备注编辑器
          <input onKeyDown={event => {
            if (event.key === "Escape" && editorOwnsEscape) event.preventDefault();
          }} />
        </label>
        <p>
          <label>
            <input type="checkbox" checked={editorOwnsEscape}
              onChange={event => setEditorOwnsEscape(event.target.checked)} />
            编辑器接管 Escape
          </label>
        </p>
      </MpDialog>
    </section>
  );
}
