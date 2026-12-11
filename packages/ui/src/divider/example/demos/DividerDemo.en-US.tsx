import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <label><input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />Compact spacing</label>
    <MpDivider description="Delivery details" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
