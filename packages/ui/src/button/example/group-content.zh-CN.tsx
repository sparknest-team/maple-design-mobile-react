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
          图文堆叠
        </MpCheckbox>
        <MpCheckbox
          checked={vertical}
          onValueChange={(next) => setVertical(next === true)}
        >
          纵向按钮组
        </MpCheckbox>
        <MpCheckbox
          checked={loading}
          onValueChange={(next) => setLoading(next === true)}
        >
          首个按钮加载中
        </MpCheckbox>
      </MpSpace>
      <MpButton.Group
        aria-label="保存或取消"
        status="primary"
        stacked={stacked}
        vertical={vertical}
      >
        <MpButton icon={<MIconCheck />} loading={loading}>
          保存
        </MpButton>
        <MpButton icon={<MIconClose />}>取消</MpButton>
      </MpButton.Group>
    </MpSpace>
  );
}
