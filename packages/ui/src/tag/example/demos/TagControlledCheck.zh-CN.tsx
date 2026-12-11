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
        可选中标签
      </MpTag>
      <MpTag checkable defaultValue={false} status="success">
        可选中标签
      </MpTag>
      <MpTag checkable status="warning" variant="outline">
        描边状态
      </MpTag>
      <MpTag checkable status="success" loading>
        加载中
      </MpTag>
    </MpSpace>
  );
}
