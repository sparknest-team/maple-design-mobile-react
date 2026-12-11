import { useState } from "react";

export default function AlertDismiss() {
  const [generation, setGeneration] = useState(0);
  const [closeCount, setCloseCount] = useState(0);
  const [closedCount, setClosedCount] = useState(0);
  const [showCustom, setShowCustom] = useState(true);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="allow-to-close"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>允许关闭</h4>
        <section>
          <MpAlert
            key={generation}
            title="傲慢与偏见"
            message="我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。"
            closable
            onClose={() => setCloseCount((count) => count + 1)}
            onClosed={() => setClosedCount((count) => count + 1)}
          />
          <p role="status">
            Close: {closeCount} · Closed: {closedCount}
          </p>
          <MpButton
            disabled={closedCount === generation}
            onClick={() => setGeneration((count) => count + 1)}
          >
            Reopen / 重新打开
          </MpButton>
        </section>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="custom-close-icon"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义关闭图标</h4>
        {showCustom && (
          <MpAlert
            title="傲慢与偏见"
            message="我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。"
            closable
            onClose={() => setShowCustom(false)}
            closeIcon={<MIconClose aria-hidden="true" />}
          />
        )}
      </section>
    </div>
  );
}
