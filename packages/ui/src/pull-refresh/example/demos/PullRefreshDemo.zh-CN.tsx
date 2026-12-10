import { useEffect, useRef, useState } from "react";

export default function DeliveryHistory() {
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("尚未刷新");
  const job = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (job.current !== null) clearTimeout(job.current);
  }, []);

  function refresh() {
    if (job.current !== null) return;
    setLoading(true);
    setMessage("正在刷新配送记录");
    job.current = setTimeout(() => {
      job.current = null;
      setCount(current => current + 1);
      setLoading(false);
      setMessage("配送记录已更新");
    }, 450);
  }

  return <section>
    <button type="button" disabled={loading} aria-busy={loading} onClick={refresh}>刷新记录</button>
    <p role="status">{message}</p>
    <output aria-label="完成次数">{count}</output>
    <div style={{ height: 210, overflowY: "auto", overscrollBehavior: "contain" }}>
      <MpPullRefresh value={loading} onChange={setLoading} onRefresh={refresh} successDuration={900}>
        <p>在列表顶部下拉</p>
        <ol>
          {Array.from({ length: 12 }, (_, index) => <li key={index}>配送记录 {index + 1}</li>)}
        </ol>
      </MpPullRefresh>
    </div>
  </section>;
}
