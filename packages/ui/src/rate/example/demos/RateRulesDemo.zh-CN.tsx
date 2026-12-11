import { useState } from "react";

export default function RatingRules() {
  const [score, setScore] = useState<number | null>(6);
  const [preview, setPreview] = useState<number | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return <section>
    <h3>十分制评分</h3>
    <label><input type="checkbox" checked={readOnly} onChange={e => setReadOnly(e.target.checked)} />只读</label>
    <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} />禁用</label>
    <p>方向键每次调整半分，再次点击当前分值即可清除。</p>
    <MpRate aria-label="十分制评分" count={10} clearable allowHalf emptyValue={null}
      value={score} onValueChange={setScore} onHoverChange={setPreview} readOnly={readOnly} disabled={disabled} />
    <p>已选分值： {score ?? "未评分"}</p>
    <p>悬停预览： {preview || "无"}</p>
  </section>;
}
