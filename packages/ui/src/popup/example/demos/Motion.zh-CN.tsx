import { useState, type CSSProperties } from "react";

export default function Motion() {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <MpButton block onClick={() => setOpen(true)}>600ms / linear 弹出层</MpButton>
      <div ref={setHost} style={{
        "--mp-popup-transition-duration": "600ms",
        "--mp-popup-transition-timing-function": "linear",
      } as CSSProperties} />
      {host && <MpPopup open={open} onOpenChange={setOpen} popupContainer={host} unmountOnClose aria-label="弹出层">
        <div style={{ padding: 24, maxWidth: 280 }}>
          <p>内容、遮罩和外层 fade 共同继承这两项 Token。</p>
          <MpButton onClick={() => setOpen(false)}>动画完成后关闭</MpButton>
        </div>
      </MpPopup>}
    </>
  );
}
