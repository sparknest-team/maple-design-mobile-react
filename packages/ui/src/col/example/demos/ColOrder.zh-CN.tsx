import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <MpCheckbox checked={reordered} onValueChange={next => setReordered(next === true)}>调整偏移和顺序</MpCheckbox>
      <MpRow gutter={0} role="group" aria-label="列顺序">
        <MpCol span={8} order={0}><MpButton size="sm">查看摘要</MpButton></MpCol>
        <MpCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <MpButton size="sm">批准交付</MpButton>
        </MpCol>
      </MpRow>
    </section>
  );
}
