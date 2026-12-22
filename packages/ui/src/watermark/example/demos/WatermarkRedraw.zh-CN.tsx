import { useRef, useState } from "react";
import type { WatermarkInstance } from "@maple-design/ui-react/watermark";

export default function WatermarkRedraw() {
  const watermark = useRef<WatermarkInstance>(null);
  const [redraws, setRedraws] = useState(0);

  async function redraw() {
    const instance = watermark.current;
    if (!instance) return;
    await document.fonts?.ready;
    await instance.redraw();
    if (watermark.current === instance) setRedraws(count => count + 1);
  }

  return (
    <div>
      <MpButton size="sm" onClick={redraw}>字体就绪后重绘</MpButton>
      <output aria-live="polite" style={{ display: "block" }}>
        完成重绘次数: {redraws}
      </output>
      <MpWatermark
        ref={watermark}
        content="仓库审核"
        font={{ fontFamily: "serif" }}
        style={{ minHeight: 160 }}
      >
        <p>发运登记</p>
      </MpWatermark>
    </div>
  );
}
