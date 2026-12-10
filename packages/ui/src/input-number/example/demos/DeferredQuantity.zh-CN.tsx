import { useState } from "react";

const canSave = ({ value }: { value?: number | null }) =>
  Promise.resolve(typeof value === "number" && value >= 3);

export default function DeferredQuantity() {
  const [quantity, setQuantity] = useState<number | null | undefined>(6);
  const [loading, setLoading] = useState(false);

  return <div style={{ display: "grid", gap: 12 }}>
    <p>输入 3 或更大的整数。确认被拒绝时，可以修改草稿并重试。</p>
    <label>
      <input type="checkbox" checked={loading} onChange={event => setLoading(event.currentTarget.checked)} />
      显示加载反馈
    </label>
    <MpInputNumber aria-label="装箱数量" editMode="popup" size="xl" mode="input"
      min={0} max={20} value={quantity} onValueChange={setQuantity}
      loading={loading} beforeCommit={canSave} />
    <output aria-label="已提交数值">{String(quantity)}</output>
  </div>;
}
