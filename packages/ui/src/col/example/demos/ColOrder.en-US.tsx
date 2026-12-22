import { useState } from "react";

export default function ColOrder() {
  const [reordered, setReordered] = useState(false);
  return (
    <section>
      <MpCheckbox checked={reordered} onValueChange={next => setReordered(next === true)}>Change offset and order</MpCheckbox>
      <MpRow gutter={0} role="group" aria-label="Column order">
        <MpCol span={8} order={0}><MpButton size="sm">Review summary</MpButton></MpCol>
        <MpCol span={8} offset={reordered ? 2 : 0} order={reordered ? -1 : 0}>
          <MpButton size="sm">Approve delivery</MpButton>
        </MpCol>
      </MpRow>
    </section>
  );
}
