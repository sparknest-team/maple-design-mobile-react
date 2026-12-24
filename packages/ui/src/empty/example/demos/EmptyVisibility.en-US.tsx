import { useState } from "react";

export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpButton onClick={() => setShowIcon((current) => !current)}>
          Toggle icon
        </MpButton>
        <MpButton onClick={() => setShowDescription((current) => !current)}>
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
