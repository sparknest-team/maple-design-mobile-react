import { useState } from "react";
export default function RateHalfPoint() {
  const [score, setScore] = useState<number | null>(3.5);
  return (
    <>
      <MpRate value={score} onValueChange={setScore} count={8} allowHalf />
      <MpRate
        value={score}
        onValueChange={setScore}
        count={8}
        icon="heart-fill"
        halfIcon="heart-half-full"
        emptyIcon="heart"
        color="var(--mp-sys-color-status-danger)"
        allowHalf
        style={{ marginTop: 4 }}
      />
    </>
  );
}
