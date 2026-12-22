import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <MpCheckbox checked={compact} onValueChange={next => setCompact(next === true)}>紧凑间距</MpCheckbox>
    <MpDivider description="配送信息" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
