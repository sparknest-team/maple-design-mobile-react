import { useState } from "react";
export default function RateIconSpacing() {
  const [score, setScore] = useState<number | null>(3);
  return (
    <MpRate value={score} onValueChange={setScore} size="8vmin" gap="1vmin" />
  );
}
