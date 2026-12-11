import { useState } from "react";
export default function RateDemo() {
  const [score, setScore] = useState<number | null>(3);
  return (
    <>
      <MpRate value={score} onValueChange={setScore} />
      <MpRate
        value={score}
        onValueChange={setScore}
        icon={MIconThumbUpFill}
        emptyIcon={MIconThumbUp}
      />
    </>
  );
}
