import { useState } from "react";
export default function RateDemo() {
  const [score, setScore] = useState<number | null>(3);
  return (
    <>
      <MpRate value={score} onChange={setScore} />
      <MpRate
        value={score}
        onChange={setScore}
        icon={MIconThumbUpFill}
        emptyIcon={MIconThumbUp}
      />
    </>
  );
}
