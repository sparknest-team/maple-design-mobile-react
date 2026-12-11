import { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>自定义插槽</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} aria-label="自定义插槽"
        title={<MIconInfoCircleFill style={{ color: "var(--mp-color-primary)" }} />}
        footer={({ close, cancel, confirm }) => (
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "0 12px 12px" }}>
            <MpButton style={{ marginBottom: 11 }} variant="text" onClick={() => close()}>关闭</MpButton>
            <MpButton style={{ marginBottom: 11 }} variant="text" onClick={event => cancel(event.nativeEvent)}>取消</MpButton>
            <MpButton style={{ marginBottom: 11 }} status="primary" onClick={event => confirm(event.nativeEvent)}>确认</MpButton>
          </div>
        )}>
        <MpCell>兰亭临帖 行书如行云流水</MpCell>
        <MpCell>兰亭临帖 行书如行云流水</MpCell>
      </MpDialog>
    </>
  );
}
