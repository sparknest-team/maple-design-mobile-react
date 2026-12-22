import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

export default function ShadowMentionDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  return <section>
    <MpButton size="sm" onClick={() => setOpen(true)}>Open reviewer editor</MpButton>
    <p id={hint}>Search by name.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <MpForm layout="vertical">
        <MpForm.Item label="Reviewer" validateStatus="danger" help="Add a reviewer before sending the request.">
          <MpMention type="textarea" options={["alice", "bob"]} editMode="popup"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="Reviewer" aria-describedby={hint} />
        </MpForm.Item>
      </MpForm>, shadow,
    )}
  </section>;
}
