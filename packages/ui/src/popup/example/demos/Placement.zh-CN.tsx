import { useState } from "react";
import type { PopupPlacement } from "@maple-design/ui-react/popup";

export default function Placement() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<PopupPlacement>("center");
  function show(next: PopupPlacement) {
    setPlacement(next);
    setOpen(true);
  }
  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => show("center")}>居中弹出</MpButton>
        <MpButton status="primary" block onClick={() => show("bottom")}>下方弹出</MpButton>
        <MpButton status="primary" block onClick={() => show("top")}>上方弹出</MpButton>
        <MpButton status="primary" block onClick={() => show("left")}>左侧弹出</MpButton>
        <MpButton status="primary" block onClick={() => show("right")}>右侧弹出</MpButton>
      </MpSpace>
      <MpPopup open={open} onOpenChange={setOpen} placement={placement} aria-label="弹出层">
        <div style={{ width: 280, padding: 24 }}>素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。</div>
      </MpPopup>
    </>
  );
}
