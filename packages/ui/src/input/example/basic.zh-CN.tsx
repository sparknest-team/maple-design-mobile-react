import { useState } from "react";
export default function DemoBasic() {
  const [basicValue, setBasicValue] = useState("");
  const [clearableValue, setClearableValue] = useState("Maple Design");
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput
        value={basicValue}
        onValueChange={(next) => setBasicValue(next ?? "")}
        placeholder="请输入内容"
      />
      <MpInput
        value={clearableValue}
        onValueChange={(next) => setClearableValue(next ?? "")}
        clearable
        placeholder="可清除文本"
      />
      <div style={{ color: "var(--mp-field-blur-color)", fontSize: 12 }}>
        当前值：{basicValue || "-"}
      </div>
    </MpSpace>
  );
}
