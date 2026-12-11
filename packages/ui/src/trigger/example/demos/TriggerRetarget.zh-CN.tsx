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
        <MpButton variant="outline" onClick={() => move(northGate.current ?? undefined)}>切换到北门并聚焦</MpButton>
        <MpButton variant="outline" onClick={() => move()}>还原入口并聚焦</MpButton>
      </MpSpace>
      <p style={{ margin: 0 }}><output aria-live="polite">{reference || "尚未切换"}</output></p>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 16, paddingBlockEnd: 72 }}>
        <MpTrigger ref={trigger} open trigger="manual" popupContainer={false} placement="bottom-start" content="今日取货指引">
          <MpButton>仓库入口</MpButton>
        </MpTrigger>
        <MpButton ref={northGate} variant="outline">北门取货处</MpButton>
      </div>
    </MpSpace>
  );
}
