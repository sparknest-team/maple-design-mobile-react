import { useState } from "react";

export default function OverlayStyle() {
  const [open, setOpen] = useState(false);
  const [useClass, setUseClass] = useState(true);
  function show(withClass: boolean) {
    setUseClass(withClass);
    setOpen(true);
  }
  return (
    <>
      <style>{".mp-popup__overlay.popup-example-overlay { background-color: rgba(0, 0, 0, 0.3); }"}</style>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => show(true)}>背景层class</MpButton>
        <MpButton status="primary" block onClick={() => show(false)}>背景层样式</MpButton>
      </MpSpace>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="弹出层"
        overlayClass={useClass ? "popup-example-overlay" : undefined}
        overlayStyle={useClass ? undefined : { backgroundColor: "rgba(0, 0, 0, 0.3)" }}>
        <div style={{ width: 280, padding: 24 }}>素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。</div>
      </MpPopup>
    </>
  );
}
