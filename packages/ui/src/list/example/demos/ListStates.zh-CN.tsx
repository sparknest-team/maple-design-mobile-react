import { useState } from "react";

export default function ListStates() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>
        正在加载联系人
      </MpCheckbox>
      <MpList data={[]} loading={loading} empty={<p>暂无联系人</p>} />
    </div>
  );
}
