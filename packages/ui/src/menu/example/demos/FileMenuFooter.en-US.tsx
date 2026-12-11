import { useRef, useState } from "react";
import type { MenuInstance } from "@maple-design/ui-react/menu";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function FileMenuFooter() {
  const menu = useRef<MenuInstance>(null);
  const saved = useRef<MenuInstance | null>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const readStatus = () => setOpen(saved.current?.computedOpen ?? null);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <button type="button" onClick={() => { saved.current = menu.current; }}>Save menu instance</button>
        <button type="button" onClick={readStatus}>Read menu status</button>
        <MpMenu ref={menu} options={actions} footer={
          <div style={{ padding: 8 }}>
            <MpButton size="xs" onClick={() => { menu.current?.close(); menu.current?.focusReference(); }}>
              Close actions
            </MpButton>
            <MpButton size="xs" onClick={readStatus}>Read status from menu</MpButton>
          </div>
        }>
          <MpButton>File actions</MpButton>
        </MpMenu>
        <output aria-live="polite">{open === null ? "Status unread" : open ? "Menu open" : "Menu closed"}</output>
      </div>
    </MpLocaleProvider>
  );
}
