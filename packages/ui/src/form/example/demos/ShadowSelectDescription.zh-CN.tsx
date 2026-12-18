import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const routes = [
  { value: "north", label: "北区" },
  { value: "east", label: "东区" },
];

export default function ShadowSelectDescription() {
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const attachRoot = useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setOpen(true)}>打开取件路线</button>
      <div ref={attachRoot} />
      {root && createPortal(
        <MpForm layout="vertical">
          <MpForm.Item label="取件路线" validateStatus="danger" help="请选择经过仓库的路线。">
            <MpSelect editMode="popup" filterable multiple options={routes} open={open}
              onOpenChange={setOpen} popupContainer={root.ownerDocument.body} />
          </MpForm.Item>
        </MpForm>,
        root,
      )}
    </section>
  );
}
