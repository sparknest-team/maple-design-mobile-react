import { useState } from "react";
import { createPortal } from "react-dom";

export default function CardClickBoundary() {
  const [externalHost, setExternalHost] = useState<HTMLDivElement | null>(null);
  const [cardClicks, setCardClicks] = useState(0);
  const [outsideClicks, setOutsideClicks] = useState(0);

  return (
    <section>
      <MpCard title="配送详情" headingLevel={3} onClick={() => setCardClicks(count => count + 1)}>
        <MpButton size="sm">点击卡片内按钮</MpButton>
        {externalHost && createPortal(
          <MpButton size="sm" onClick={() => setOutsideClicks(count => count + 1)}>
            点击卡片外按钮
          </MpButton>,
          externalHost,
        )}
      </MpCard>
      <div ref={setExternalHost} style={{ marginBlock: 12 }} />
      <output>卡片点击次数 {cardClicks} · 外部点击次数 {outsideClicks}</output>
    </section>
  );
}
