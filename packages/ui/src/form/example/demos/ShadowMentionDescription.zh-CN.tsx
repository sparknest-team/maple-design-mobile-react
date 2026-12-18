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
    <button type="button" onClick={() => setOpen(true)}>打开审核人编辑器</button>
    <p id={hint}>按姓名搜索。</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <MpForm layout="vertical">
        <MpForm.Item label="审核人" validateStatus="danger" help="发送申请前请添加审核人。">
          <MpMention type="textarea" options={["alice", "bob"]} editMode="popup"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="审核人" aria-describedby={hint} />
        </MpForm.Item>
      </MpForm>, shadow,
    )}
  </section>;
}
