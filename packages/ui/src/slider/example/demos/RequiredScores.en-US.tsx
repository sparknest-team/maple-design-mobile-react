import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

const requiredEmptyValues = [0];

export default function RequiredScores() {
  const [priority, setPriority] = useState<SliderModelValue>(0);
  const [rating, setRating] = useState<number | null>(0);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Required scores">
      <MpForm model={{ priority, rating }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([priority, rating].join(" / "))}>
        <MpForm.Item field="priority" label="Delivery priority" required validateTrigger={[]}>
          <MpSlider ariaLabel="Delivery priority" value={priority} onValueChange={setPriority}
            min={0} max={5} showInput editMode="direct" emptyValues={requiredEmptyValues} />
        </MpForm.Item>
        <MpForm.Item field="rating" label="Delivery rating" required validateTrigger={[]}>
          <MpRate ariaLabel="Delivery rating" value={rating} onValueChange={setRating}
            editMode="direct" emptyValues={requiredEmptyValues} />
        </MpForm.Item>
        <MpButton htmlType="submit">Save scores</MpButton>
      </MpForm>
      <p>Saved scores <output>{saved || "Pending"}</output></p>
    </section>
  );
}
