import { useState } from "react";
export default function SkeletonBasic() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <MpSwitch
        aria-label="Loading"
        value={loading}
        onValueChange={(next) => setLoading(Boolean(next))}
      />
      <MpSkeleton loading={loading}>Loaded data</MpSkeleton>
    </>
  );
}
