import { useCallback, useRef, useState } from "react";
import type { PopupBeforeClose, PopupInstance } from "@maple-design/ui-react/popup";

export default function Guard() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const decision = useRef<((allow: boolean) => void) | null>(null);
  const popup = useRef<PopupInstance>(null);
  const beforeClose = useCallback<PopupBeforeClose>(({ reason }, done, { signal }) => {
    setReason(reason);
    decision.current = value => { decision.current = null; done(value); };
    signal.addEventListener("abort", () => { decision.current = null; }, { once: true });
  }, []);
  return (
    <section>
      <MpButton size="sm" onClick={() => { setReason(""); setOpen(true); }}>打开带关闭守卫的弹层</MpButton>
      <MpPopup ref={popup} open={open} onOpenChange={setOpen} placement="bottom" aria-label="确认关闭配送偏好" beforeClose={beforeClose}>
        {({ close, pending }) => (
          <section style={{ padding: 24 }}>
            <p role="status">当前关闭原因 {reason}</p>
            <MpButton size="sm" disabled={pending} onClick={() => void close()}>关闭弹层</MpButton>{" "}
            <MpButton size="sm" disabled={pending} onClick={() => void popup.current?.close()}>调用关闭方法</MpButton>{" "}
            <MpButton size="sm" disabled={pending} onClick={() => setOpen(false)}>将 open 设为 false</MpButton>
            <div>
              <MpButton size="sm" disabled={!pending} onClick={() => decision.current?.(false)}>拒绝并保留</MpButton>{" "}
              <MpButton size="sm" disabled={!pending} onClick={() => decision.current?.(true)}>允许关闭</MpButton>
            </div>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
