import { useState } from "react";
export default function DemoTextareaDemo() {
  const [value, setValue] = useState("");
  const [trimmed, setTrimmed] = useState("");
  return (
    <MpSpace direction="column">
      <MpTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        clearable
        placeholder="请输入多行文本"
        aria-label="受控文本"
      />
      <p role="status">当前值：{value || "（空）"}</p>
      <MpTextarea
        defaultValue="这是一段非受控初始文本"
        aria-label="非受控文本"
      />
      <MpTextarea
        modelModifiers={{ trim: true }}
        value={trimmed}
        onValueChange={(next) => setTrimmed(next ?? "")}
        placeholder="输入首尾空白，观察模型值"
        aria-label="去除首尾空白"
      />
      <p role="status">去除空白后的值：{JSON.stringify(trimmed)}</p>
    </MpSpace>
  );
}
