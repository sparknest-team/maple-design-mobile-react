import { useState } from "react";

export default function Disabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpButton onClick={() => setDisabled(!disabled)}>
        {disabled ? "启用" : "禁用"}
      </MpButton>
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
