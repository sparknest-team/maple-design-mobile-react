import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function Events() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>注册事件</MpButton>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="弹出层"
        onOpen={() => Message.info("open")} onOpened={() => Message.success("opened")}
        onClose={() => Message.warning("close")} onClosed={() => Message.error("closed")}>
        <div style={{ width: 280, padding: 24 }}>素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。</div>
      </MpPopup>
    </>
  );
}
