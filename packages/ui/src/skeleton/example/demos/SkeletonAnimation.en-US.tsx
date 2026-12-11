import { useState } from "react";
export default function SkeletonAnimation() {
  const [animation, setAnimation] = useState(true);
  return (
    <>
      <MpSwitch
        aria-label="Animation"
        value={animation}
        onValueChange={(next) => setAnimation(Boolean(next))}
      />
      <MpSkeleton title avatar animation={animation}>
        Loaded data
      </MpSkeleton>
    </>
  );
}
