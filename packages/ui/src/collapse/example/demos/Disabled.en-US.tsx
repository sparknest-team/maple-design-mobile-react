import { useState } from "react";

export default function Disabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        Disable items
      </MpCheckbox>
      <MpCollapse defaultValue={[1]}>
        <MpCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name={1}
          disabled={disabled}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name={2}
          disabled={disabled}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
