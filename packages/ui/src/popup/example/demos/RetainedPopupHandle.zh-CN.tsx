import { useRef, useState } from "react";
import type { PopupInstance } from "@maple-design/ui-react/popup";

export default function RetainedPopupHandle() {
  const popup = useRef<PopupInstance>(null);
  const previous = useRef<PopupInstance | null>(null);
  const [mounted, setMounted] = useState(false);
  const [detached, setDetached] = useState(false);
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<boolean | null>(null);
  const [notifications, setNotifications] = useState(0);

  return (
    <section>
      <button type="button" onClick={() => {
        previous.current = null;
        setAccepted(null);
        setDetached(false);
        setNotifications(0);
        setLoading(false);
        setPending(null);
        setMounted(true);
      }}>挂载配送面板</button>{" "}
      <button type="button" disabled={!detached} onClick={async () => {
        if (previous.current) setAccepted(await previous.current.close());
      }}>调用旧关闭句柄</button>
      <p>
        <output>{accepted === null ? "尚未调用" : accepted ? "已接受关闭" : "已拒绝关闭"}</output>
        {" · 关闭通知数 "}{notifications}
      </p>
      {mounted && (
        <MpPopup ref={popup} defaultOpen loading={loading} placement="bottom" aria-label="暂存的配送面板"
          onOpenChange={open => {
            if (!open) {
              setNotifications(count => count + 1);
              setMounted(false);
            }
          }}>
          <div style={{ padding: 24 }}>
            <p>卸载面板后，再调用之前保存的关闭句柄。</p>
            <button type="button" onClick={() => { previous.current = popup.current; }}>保存弹层实例</button>
            <button type="button" aria-pressed={loading} onClick={() => setLoading(value => !value)}>切换加载状态</button>
            <button type="button" onClick={() => setPending(previous.current?.pending ?? null)}>读取保存实例的状态</button>
            <output aria-live="polite">{pending === null ? "尚未读取" : pending ? "等待中" : "空闲"}</output>
            <button type="button" onClick={() => {
              previous.current = popup.current;
              setDetached(true);
              setMounted(false);
            }}>卸载配送面板</button>
          </div>
        </MpPopup>
      )}
    </section>
  );
}
