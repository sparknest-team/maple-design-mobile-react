import { useState } from "react";

export default function CardFloatingDemo() {
  const [floating, setFloating] = useState(false);
  return (
    <MpCard
      floating={floating}
      onFloatingChange={setFloating}
      title="Project overview"
      floatingDuration={250}
      footer={
        <MpButton status="primary" onClick={() => setFloating(true)}>
          Expand
        </MpButton>
      }
      floatingContent={<p style={{ padding: 16 }}>Expanded project details.</p>}
      closeButton={
        <MpButton
          aria-label="Close expanded card"
          onClick={(event) => {
            event.stopPropagation();
            setFloating(false);
          }}
        >
          Close
        </MpButton>
      }
    >
      Summary content
    </MpCard>
  );
}
