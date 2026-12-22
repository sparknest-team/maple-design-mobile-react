import { useState } from "react";
export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={showIcon} onValueChange={next => setShowIcon(next === true)}>
          Show icon
        </MpCheckbox>
        <MpCheckbox checked={showDescription} onValueChange={next => setShowDescription(next === true)}>
          Show description
        </MpCheckbox>
      </MpSpace>
      <MpEmpty
        data-demo-empty
        description="Dynamic empty state"
        showIcon={showIcon}
        showDescription={showDescription}
      />
    </MpSpace>
  );
}
