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
          Click inside the icon
        </MpButton>
        {host && createPortal(
          <MpButton size="sm" variant="outline" onClick={() => setOutsideClicks(count => count + 1)}>
            Click outside the icon
          </MpButton>,
          host,
        )}
      </MpIcon>
      <div ref={setHost} />
      <output>Icon clicks {iconClicks} · Outside clicks {outsideClicks}</output>
    </MpSpace>
  );
}
