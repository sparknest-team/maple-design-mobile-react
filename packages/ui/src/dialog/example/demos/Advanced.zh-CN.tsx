import { useState } from "react";

export default function Advanced() {
  const [hideFooterOpen, setHideFooterOpen] = useState(false);
  const [hideTitleOpen, setHideTitleOpen] = useState(false);
  const [customBodyOpen, setCustomBodyOpen] = useState(false);
  const [unmountOpen, setUnmountOpen] = useState(false);

  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setHideFooterOpen(true)}>隐藏 Footer</MpButton>
      <MpDialog open={hideFooterOpen} onOpenChange={setHideFooterOpen} status="info" footer={false} title="兰亭序" message="兰亭临帖 行书如行云流水" />
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setHideTitleOpen(true)}>隐藏标题</MpButton>
      <MpDialog open={hideTitleOpen} onOpenChange={setHideTitleOpen} status="warning" hideTitle aria-label="兰亭序" message="兰亭临帖 行书如行云流水" />
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setCustomBodyOpen(true)}>自定义 body</MpButton>
      <MpDialog open={customBodyOpen} onOpenChange={setCustomBodyOpen} status="info" title="兰亭序" messageAlign="center"
        bodyStyle={{ padding: 0, background: "rgba(41, 121, 255, 0.08)", borderRadius: 8, fontWeight: 500 }}>
        <div style={{ padding: "16px 20px" }}>兰亭临帖 行书如行云流水</div>
      </MpDialog>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setUnmountOpen(true)}>关闭后卸载</MpButton>
      <MpDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose title="兰亭序" message="兰亭临帖 行书如行云流水" />
    </>
  );
}
