import { Message } from "@maple-design/ui-react/message";
import { useState } from "react";
export default function RateChangeLog() {
  const [score, setScore] = useState<number | null>(3);
  return (
    <MpRate
      value={score}
      onChange={(nextScore) => {
        setScore(nextScore);
        Message({ content: "click " + nextScore, position: "top" });
      }}
    />
  );
}
