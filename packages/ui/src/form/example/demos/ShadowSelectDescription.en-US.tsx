import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const routes = [
  { value: "north", label: "North district" },
  { value: "east", label: "East district" },
];

export default function ShadowSelectDescription() {
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const attachRoot = useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return (
    <section>
      <MpButton size="sm" onClick={() => setOpen(true)}>Open pickup routes</MpButton>
      <div ref={attachRoot} />
      {root && createPortal(
        <MpForm layout="vertical">
          <MpForm.Item label="Pickup route" validateStatus="danger" help="Choose a route that serves the warehouse.">
            <MpSelect editMode="popup" filterable multiple options={routes} open={open}
              onOpenChange={setOpen} popupContainer={root.ownerDocument.body} />
          </MpForm.Item>
        </MpForm>,
        root,
      )}
    </section>
  );
}
