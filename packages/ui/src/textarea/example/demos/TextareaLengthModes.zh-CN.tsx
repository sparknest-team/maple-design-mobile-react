import { useState } from "react";
export default function DemoTextareaLengthModes() {
  const [limitedValue, setLimitedValue] = useState("");
  return (
    <>
      <p>长度按 UTF-16 码元计算；边界不足时舍去整个 emoji，不拆开代理对。</p>
      <MpTextarea
        value={limitedValue}
        onValueChange={(next) => setLimitedValue(next ?? "")}
        clearable
        maxLength={100}
        showWordLimit
        placeholder="最多输入 100 个字符"
        resize
        rows={4}
        variant="outline"
      />
    </>
  );
}
