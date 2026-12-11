import { useState } from "react";
export default function RateDirectionAndFocus() {
  const [score, setScore] = useState<number | null>(2.5);
  return (
    <MpSpace direction="column">
      <p>
        {" "}
        Tab to focus; arrows change half a point; Home resets, End selects the
        maximum. Click the current rating again to clear.{" "}
      </p>
      <MpRate
        value={score}
        onValueChange={setScore}
        allowHalf
        clearable
        aria-label="Service rating"
      />
      <span>Current rating: {score}</span>
      <MpRate defaultValue={3} readOnly aria-label="Readonly rating" />
      <MpRate defaultValue={3} disabled aria-label="Disabled rating" />
    </MpSpace>
  );
}
