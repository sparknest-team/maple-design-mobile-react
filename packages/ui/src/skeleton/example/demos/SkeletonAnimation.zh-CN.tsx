import { useState } from "react";
export default function SkeletonAnimation() {
  const [animation, setAnimation] = useState(true);
  return (
    <>
      <MpSwitch
        aria-label="骨架屏动画"
        value={animation}
        onValueChange={(next) => setAnimation(Boolean(next))}
      />
      <MpSkeleton title avatar animation={animation}>
        加载的数据
      </MpSkeleton>
    </>
  );
}
