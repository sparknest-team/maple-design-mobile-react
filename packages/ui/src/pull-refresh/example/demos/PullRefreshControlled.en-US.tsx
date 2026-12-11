import { useState } from "react";

export default function ReviewRefreshRequests() {
  const [accept, setAccept] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState(0);
  return <section>
    <label><input type="checkbox" checked={accept} onChange={event => setAccept(event.target.checked)} /> Accept pull requests</label>
    <button type="button" disabled={!loading} onClick={() => setLoading(false)}>Finish loading</button>
    <output aria-label="Refresh requests received">{requests}</output>
    <div style={{ height: 200, overflowY: "auto", overscrollBehavior: "contain" }}>
      <MpPullRefresh value={loading} onChange={next => { if (accept) setLoading(next); }}
        onRefresh={() => setRequests(current => current + 1)} successDuration="800" animationDuration="150">
        <ol style={{ minHeight: 220 }}>
          {Array.from({ length: 8 }, (_, index) => <li key={index}>Pending record {index + 1}</li>)}
        </ol>
      </MpPullRefresh>
    </div>
  </section>;
}
