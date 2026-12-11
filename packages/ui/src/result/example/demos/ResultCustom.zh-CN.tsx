import { useState } from "react";

export default function ResultCustom() {
  const [ready, setReady] = useState(false);
  return (
    <MpResult status="success" imageSize="64"
      icon={({size}) => <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: size, height: size,
        marginInline: "auto", border: "1px solid currentColor", borderRadius: "50%", fontSize: 32 }}>✓</span>}
      title={<h4 style={{ margin: 0 }}>报告已生成</h4>}
      subtitle="数据已整理完毕。"
      extra={<button type="button" onClick={() => setReady(true)}>查看报告摘要</button>}>
      <output aria-live="polite">{ready && "包含 12 条配送记录"}</output>
    </MpResult>
  );
}
