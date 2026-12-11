import { useState } from "react";

export default function ListStates() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <label>
        <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
        正在加载联系人
      </label>
      <MpList data={[]} loading={loading} empty={<p>暂无联系人</p>} />
    </div>
  );
}
