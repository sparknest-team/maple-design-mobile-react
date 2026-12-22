import { useState } from "react";

export default function ReviewRefreshRequests() {
  const [accept, setAccept] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState(0);
  return <section>
    <MpCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>接受下拉请求</MpCheckbox>
    <MpButton size="sm" disabled={!loading} onClick={() => setLoading(false)}>结束加载</MpButton>
    <output aria-label="收到的刷新请求">{requests}</output>
    <div style={{ height: 200, overflowY: "auto", overscrollBehavior: "contain" }}>
      <MpPullRefresh value={loading} onChange={next => { if (accept) setLoading(next); }}
        onRefresh={() => setRequests(current => current + 1)} successDuration="800" animationDuration="150">
        <ol style={{ minHeight: 220 }}>
          {Array.from({ length: 8 }, (_, index) => <li key={index}>待更新记录 {index + 1}</li>)}
        </ol>
      </MpPullRefresh>
    </div>
  </section>;
}
