import { useEffect, useRef, useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function ConfirmRemove() {
  const [open, setOpen] = useState(false);
  const decision = useRef<((remove: boolean) => void) | null>(null);
  useEffect(() => () => decision.current?.(false), []);
  function finish(remove: boolean) {
    decision.current?.(remove);
    decision.current = null;
    setOpen(false);
  }
  return (
    <section>
      <MpUpload aria-label="报销附件" defaultValue={sampleItems} showUploadButton={false}
        beforeRemove={() => {
          setOpen(true);
          return new Promise<boolean>(resolve => { decision.current = resolve; });
        }} />
      <MpDialog title="确认移除附件" open={open} footer={false}
        onOpenChange={value => { if (!value) finish(false); }}>
        <MpSpace wrap size={8}>
          <MpButton variant="outline" onClick={() => finish(false)}>保留附件</MpButton>
          <MpButton status="danger" onClick={() => finish(true)}>确认移除</MpButton>
        </MpSpace>
      </MpDialog>
    </section>
  );
}
