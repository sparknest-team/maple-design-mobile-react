import { useState } from "react";
export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpButton onClick={() => setShowIcon(!showIcon)}>Toggle icon</MpButton>
        <MpButton onClick={() => setShowDescription(!showDescription)}>
          Toggle description
        </MpButton>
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
