import { useState } from "react";

export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpButton onClick={() => setShowIcon((current) => !current)}>
          切换图标
        </MpButton>
        <MpButton onClick={() => setShowDescription((current) => !current)}>
          切换描述
        </MpButton>
      </MpSpace>
      <MpEmpty
        data-demo-empty
        description="动态空状态"
        showIcon={showIcon}
        showDescription={showDescription}
      />
    </MpSpace>
  );
}
