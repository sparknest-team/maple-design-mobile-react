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
    <MpSpace wrap align="center">
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Editing mode"
        value={popup ? "popup" : "direct"}
        options={[
          { label: "Direct editing", value: "direct" },
          { label: "Popup editing", value: "popup" },
        ]}
        onValueChange={next => {
          setOpen(false);
          setPopup(next === "popup");
        }}
      />
      <MpButton size="sm" onClick={() => setOpen(true)}>Open zone chooser</MpButton>
    </MpSpace>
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
