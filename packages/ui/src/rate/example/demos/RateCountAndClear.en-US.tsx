import { useState } from "react";
export default function RateCountAndClear() {
  const [clearableScore, setClearableScore] = useState<number | null>(3.5);
  const [score, setScore] = useState<number | null>(3);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="clearable"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Can Be Cleared</h4>
        <MpRate
          value={clearableScore}
          onValueChange={setClearableScore}
          clearable
          allowHalf
        />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="custom-total-rating"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          Customize Total Rating
        </h4>
        <MpRate value={score} onValueChange={setScore} count={8} />
      </section>
    </div>
  );
}
