import { useState } from "react";

export default function SafeAreaPopup() {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [reversed, setReversed] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={8}>
        <MpButton variant="outline" aria-pressed={reversed} onClick={() => setReversed(value => !value)}>
          交换左右留白
        </MpButton>
        <MpButton onClick={() => setOpen(true)}>打开浮层</MpButton>
      </MpSpace>
      <MpSafeArea ref={setHost} edges={[]} insets={{ left: reversed ? 12 : 44, right: reversed ? 44 : 12, bottom: 24 }}
        style={{ position: "relative", transform: "translateZ(0)", minHeight: 150, border: "1px solid currentColor" }}>
        {host && <MpPopup open={open} onOpenChange={setOpen} popupContainer={host} placement="bottom"
          overlay={false} lockScroll={false} aria-label="配送操作"
          safeAreaInsetLeft safeAreaInsetRight safeAreaInsetBottom>
          {({ close }) => <MpSafeArea edges={["left", "right", "bottom"]} tag="section" style={{ padding: 12 }}>
            <p style={{ margin: "0 0 8px" }}>浮层使用此区域提供的安全区。</p>
            <MpButton size="sm" variant="outline" onClick={() => void close()}>关闭浮层</MpButton>
          </MpSafeArea>}
        </MpPopup>}
      </MpSafeArea>
    </MpSpace>
  );
}
