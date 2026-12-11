import { useState } from "react";
export default function RateAppearanceDemo() {
  const [score, setScore] = useState<number | null>(3);
  return (
    <MpRate
      value={score}
      onValueChange={setScore}
      icon={MIconHeartFill}
      emptyIcon={MIconHeart}
      color="var(--mp-color-danger)"
      emptyColor="var(--mp-color-danger)"
    />
  );
}
