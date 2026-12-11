import { useState } from "react";
export default function SkeletonBasic() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <MpSwitch
        aria-label="加载状态"
        value={loading}
        onValueChange={(next) => setLoading(Boolean(next))}
      />
      <MpSkeleton loading={loading}>加载的数据</MpSkeleton>
    </>
  );
}
