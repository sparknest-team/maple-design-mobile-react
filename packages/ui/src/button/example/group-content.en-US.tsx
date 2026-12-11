import { useState } from "react";

export default function ButtonGroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={stacked}
          onValueChange={(next) => setStacked(next === true)}
        >
          Stacked labels
        </MpCheckbox>
        <MpCheckbox
          checked={vertical}
          onValueChange={(next) => setVertical(next === true)}
        >
          Vertical group
        </MpCheckbox>
        <MpCheckbox
          checked={loading}
          onValueChange={(next) => setLoading(next === true)}
        >
          Load first action
        </MpCheckbox>
      </MpSpace>
      <MpButton.Group
        aria-label="Save or cancel"
        status="primary"
        stacked={stacked}
        vertical={vertical}
      >
        <MpButton icon={<MIconCheck />} loading={loading}>
          Save
        </MpButton>
        <MpButton icon={<MIconClose />}>Cancel</MpButton>
      </MpButton.Group>
    </MpSpace>
  );
}
