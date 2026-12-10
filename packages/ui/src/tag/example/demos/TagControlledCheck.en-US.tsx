import { useState } from "react";

export default function TagControlledCheck() {
  const [checked, setChecked] = useState(true);
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag
        value={checked}
        onValueChange={setChecked}
        checkable
        status="primary"
      >
        Selectable tag
      </MpTag>
      <MpTag checkable defaultValue={false} status="success">
        Selectable tag
      </MpTag>
      <MpTag checkable status="warning" variant="outline">
        Outline state
      </MpTag>
      <MpTag checkable status="success" loading>
        Loading
      </MpTag>
    </MpSpace>
  );
}
