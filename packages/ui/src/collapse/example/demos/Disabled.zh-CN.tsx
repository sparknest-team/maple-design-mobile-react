import { useState } from "react";

export default function Disabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        禁用面板
      </MpCheckbox>
      <MpCollapse defaultValue={[1]}>
        <MpCollapse.Item
          title="北京今日头条科技有限公司"
          name={1}
          disabled={disabled}
        >
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item
          title="北京今日头条科技有限公司"
          name={2}
          disabled={disabled}
        >
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
