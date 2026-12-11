import { useState } from "react";
import { createPortal } from "react-dom";

export default function IconClickBoundary() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [iconClicks, setIconClicks] = useState(0);
  const [outsideClicks, setOutsideClicks] = useState(0);

  return (
    <MpSpace direction="column" size={8}>
      <MpIcon style={{ display: "contents" }} onClick={() => setIconClicks(count => count + 1)}>
        <MpButton size="sm" variant="outline" icon={<MIconCheckCircle aria-hidden="true" />}>
          点击图标内按钮
        </MpButton>
        {host && createPortal(
          <MpButton size="sm" variant="outline" onClick={() => setOutsideClicks(count => count + 1)}>
            点击图标外按钮
          </MpButton>,
          host,
        )}
      </MpIcon>
      <div ref={setHost} />
      <output>图标内点击次数 {iconClicks} · 图标外点击次数 {outsideClicks}</output>
    </MpSpace>
  );
}
