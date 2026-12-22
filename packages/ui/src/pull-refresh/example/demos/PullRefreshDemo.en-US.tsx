import { useEffect, useRef, useState } from "react";

export default function DeliveryHistory() {
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Awaiting refresh");
  const job = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (job.current !== null) clearTimeout(job.current);
  }, []);

  function refresh() {
    if (job.current !== null) return;
    setLoading(true);
    setMessage("Refreshing delivery history");
    job.current = setTimeout(() => {
      job.current = null;
      setCount(current => current + 1);
      setLoading(false);
      setMessage("Delivery history updated");
    }, 450);
  }

  return <section>
    <MpButton size="sm" disabled={loading} aria-busy={loading} onClick={refresh}>Refresh records</MpButton>
    <p role="status">{message}</p>
    <output aria-label="Completed refreshes">{count}</output>
    <div style={{ height: 210, overflowY: "auto", overscrollBehavior: "contain" }}>
      <MpPullRefresh value={loading} onChange={setLoading} onRefresh={refresh} successDuration={900}>
        <p>Pull down at the top of the list</p>
        <ol>
          {Array.from({ length: 12 }, (_, index) => <li key={index}>Delivery record {index + 1}</li>)}
        </ol>
      </MpPullRefresh>
    </div>
  </section>;
}
