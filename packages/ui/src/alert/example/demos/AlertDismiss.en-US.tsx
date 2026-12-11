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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Allow To Close</h4>
        <section>
          <MpAlert
            key={generation}
            title="Pride and Prejudice"
            message="I cannot say when or where I first fell in love with you."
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
            Reopen / Reopen
          </MpButton>
        </section>
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="custom-close-icon"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Custom Close Icon</h4>
        {showCustom && (
          <MpAlert
            title="Pride and Prejudice"
            message="I cannot say when or where I first fell in love with you."
            closable
            onClose={() => setShowCustom(false)}
            closeIcon={<MIconClose aria-hidden="true" />}
          />
        )}
      </section>
    </div>
  );
}
