import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

const requiredEmptyValues = [0];

export default function RequiredScores() {
  const [priority, setPriority] = useState<SliderModelValue>(0);
  const [rating, setRating] = useState<number | null>(0);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="必填评分">
      <MpForm model={{ priority, rating }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([priority, rating].join(" / "))}>
        <MpForm.Item field="priority" label="配送优先级" required validateTrigger={[]}>
          <MpSlider ariaLabel="配送优先级" value={priority} onValueChange={setPriority}
            min={0} max={5} showInput editMode="direct" emptyValues={requiredEmptyValues} />
        </MpForm.Item>
        <MpForm.Item field="rating" label="配送评分" required validateTrigger={[]}>
          <MpRate ariaLabel="配送评分" value={rating} onValueChange={setRating}
            editMode="direct" emptyValues={requiredEmptyValues} />
        </MpForm.Item>
        <MpButton htmlType="submit">保存评分</MpButton>
      </MpForm>
      <p>已保存的分值 <output>{saved || "待填写"}</output></p>
    </section>
  );
}
