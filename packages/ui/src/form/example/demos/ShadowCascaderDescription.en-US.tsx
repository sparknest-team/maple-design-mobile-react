import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const zones = [
  { value: "port", label: "Port" },
  { value: "hill", label: "Hill" },
];

export default function ShadowCascaderDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [popup, setPopup] = useState(false);
  const [open, setOpen] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return <section>
    <label>Editing mode{" "}
      <select value={popup ? "popup" : "direct"} onChange={event => {
        setOpen(false);
        setPopup(event.currentTarget.value === "popup");
      }}>
        <option value="direct">Direct editing</option>
        <option value="popup">Popup editing</option>
      </select>
    </label>
    <button type="button" onClick={() => setOpen(true)}>Open zone chooser</button>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <MpForm layout="vertical">
        <MpForm.Item label="Delivery zones" validateStatus="danger" help="Choose an eligible delivery zone.">
          <MpCascader key={popup ? "popup" : "direct"} options={zones} multiple filterable
            editMode={popup ? "popup" : "direct"} open={open} onOpenChange={setOpen}
            popupContainer={shadow.ownerDocument.body} aria-label="Delivery zones" />
        </MpForm.Item>
      </MpForm>, shadow,
    )}
  </section>;
}
