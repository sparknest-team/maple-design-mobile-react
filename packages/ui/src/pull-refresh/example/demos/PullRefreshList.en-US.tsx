import { useEffect, useRef, useState } from "react";

export default function PullRefreshList() {
  const [loading, setLoading] = useState(false);
  const [updated, setUpdated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => {
    clearTimeout(timer.current);
    timer.current = undefined;
    setLoading(false);
  }, []);

  function refresh() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setUpdated(previous => !previous);
      setLoading(false);
    }, 2000);
  }

  return (
    <div style={{ height: 360, overflow: "auto", overscrollBehavior: "contain" }}>
      <MpPullRefresh value={loading} onChange={setLoading} onRefresh={refresh} successDuration={2000}>
        {Array.from({ length: 30 }, (_, index) => (
          <MpCell key={index} border>{updated ? "New list item" : "List item"} {index + 1}</MpCell>
        ))}
      </MpPullRefresh>
    </div>
  );
}
