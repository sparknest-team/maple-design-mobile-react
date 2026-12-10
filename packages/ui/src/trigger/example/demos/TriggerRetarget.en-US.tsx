import { useRef, useState } from "react";
import type { TriggerInstance } from "@maple-design/ui-react/trigger";

export default function TriggerRetarget() {
  const trigger = useRef<TriggerInstance>(null);
  const northGate = useRef<HTMLButtonElement>(null);
  const [reference, setReference] = useState("");

  function move(target?: HTMLButtonElement) {
    const instance = trigger.current;
    if (!instance) return;
    instance.setReference(target);
    setReference(instance.getReference()?.textContent ?? "");
    instance.focusReference();
  }

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={8}>
        <MpButton variant="outline" onClick={() => move(northGate.current ?? undefined)}>Switch and focus the north gate</MpButton>
        <MpButton variant="outline" onClick={() => move()}>Restore and focus the entrance</MpButton>
      </MpSpace>
      <p style={{ margin: 0 }}><output aria-live="polite">{reference || "Reference unchanged"}</output></p>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 16, paddingBlockEnd: 72 }}>
        <MpTrigger ref={trigger} open trigger="manual" popupContainer={false} placement="bottom-start" content="Pickup instructions for today">
          <MpButton>Warehouse entrance</MpButton>
        </MpTrigger>
        <MpButton ref={northGate} variant="outline">North gate pickup</MpButton>
      </div>
    </MpSpace>
  );
}
