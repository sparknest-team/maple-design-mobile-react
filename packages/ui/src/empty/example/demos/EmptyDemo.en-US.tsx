import { useState } from "react";
export default function EmptyDemo() {
  const [attempts, setAttempts] = useState(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="extra-slot"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Extra Action</h4>
        <MpEmpty
          description={
            attempts
              ? "No data. Local refresh completed."
              : "No data, please reload"
          }
          extra={
            <>
              <MpButton
                status="primary"
                onClick={() => setAttempts((count) => count + 1)}
              >
                Reload
              </MpButton>
              <p aria-live="polite">Local refresh attempts: {attempts}</p>
            </>
          }
        />
      </section>
      <section
        data-comparison-scene="custom-image"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          Custom Image and Copy
        </h4>
        <MpSpace direction="column" size={24}>
          <MpEmpty image={<MIconAlertCircle aria-hidden="true" />}>
            No data, please reload!!
          </MpEmpty>
          <MpEmpty
            imageUrl="https://maple.show/vue/cat.jpg"
            alt="Empty state image"
            description="Custom image and text"
          />
        </MpSpace>
      </section>
    </div>
  );
}
