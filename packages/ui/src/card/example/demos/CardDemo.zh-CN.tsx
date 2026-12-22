import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return <section>
    <MpButton size="sm" onClick={() => setOpen(true)}>编辑配送备注</MpButton>
    <MpCard title="配送详情" headingLevel={3} floating={open} onFloatingChange={setOpen}
      closeButtonAriaLabel="关闭详情"
      floatingContent={<label>配送备注 <MpInput editMode="direct" defaultValue="请按门铃"/></label>}>
      预计周五送达
    </MpCard>
  </section>;
}
